package com.tienda.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tienda.backend.model.Fruta;

public interface FrutaRepository extends JpaRepository<Fruta, Long> {
}
