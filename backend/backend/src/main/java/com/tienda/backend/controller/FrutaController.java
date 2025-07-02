package com.tienda.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tienda.backend.model.Fruta;
import com.tienda.backend.repository.FrutaRepository;

@CrossOrigin(origins = "http://localhost:4200") // Para permitir conexión con Angular más adelante
@RestController
@RequestMapping("/api/frutas")
public class FrutaController {

    private final FrutaRepository frutaRepository;

    public FrutaController(FrutaRepository frutaRepository) {
        this.frutaRepository = frutaRepository;
    }

    @GetMapping
    public List<Fruta> getAll() {
        return frutaRepository.findAll();
    }

    @PostMapping
    public Fruta save(@RequestBody Fruta fruta) {
        return frutaRepository.save(fruta);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        frutaRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Fruta update(@PathVariable Long id, @RequestBody Fruta fruta) {
    fruta.setId(id);
    return frutaRepository.save(fruta);
}

}
