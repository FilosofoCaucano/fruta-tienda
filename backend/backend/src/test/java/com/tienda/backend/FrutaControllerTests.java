package com.tienda.backend;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.tienda.backend.model.Fruta;
import com.tienda.backend.repository.FrutaRepository;

@SpringBootTest
@AutoConfigureMockMvc
class FrutaControllerTests {

	private static final String MANGO = """
			{"nombre": "Mango", "precio": 2000, "stock": 10, "descuento": 25, "bono": "2x1"}""";

	@Autowired
	private MockMvc mvc;

	@Autowired
	private FrutaRepository repository;

	@BeforeEach
	void emptyShop() {
		repository.deleteAll();
	}

	private Long save(String name) {
		Fruta fruta = new Fruta();
		fruta.setNombre(name);
		fruta.setPrecio(1000.0);
		fruta.setStock(5);
		return repository.save(fruta).getId();
	}

	@Test
	void createsAFruitAndCalculatesItsDiscount() throws Exception {
		mvc.perform(post("/api/frutas").contentType(MediaType.APPLICATION_JSON).content(MANGO))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").isNumber())
				.andExpect(jsonPath("$.precioConDescuento").value(1500.0));
		mvc.perform(get("/api/frutas"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$", hasSize(1)))
				.andExpect(jsonPath("$[0].nombre").value("Mango"));
	}

	@Test
	void withoutADiscountThePriceStaysTheSame() throws Exception {
		save("Lulo");
		mvc.perform(get("/api/frutas")).andExpect(jsonPath("$[0].precioConDescuento").value(1000.0));
	}

	@Test
	void editsTheFruitInTheUrl() throws Exception {
		Long id = save("Guayaba");
		mvc.perform(put("/api/frutas/{id}", id).contentType(MediaType.APPLICATION_JSON).content(MANGO))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value(id))
				.andExpect(jsonPath("$.nombre").value("Mango"));
		mvc.perform(get("/api/frutas")).andExpect(jsonPath("$", hasSize(1)));
	}

	@Test
	void deletesAFruit() throws Exception {
		Long id = save("Mora");
		mvc.perform(delete("/api/frutas/{id}", id)).andExpect(status().isOk());
		mvc.perform(get("/api/frutas")).andExpect(jsonPath("$", hasSize(0)));
	}
}
