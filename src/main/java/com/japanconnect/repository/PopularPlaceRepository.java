package com.japanconnect.repository;

import com.japanconnect.model.PopularPlace;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PopularPlaceRepository extends JpaRepository<PopularPlace, Long> {
}
