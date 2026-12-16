package com.japanconnect.repository;

import com.japanconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findByEmail(String email);
    List<User> findByEmailIgnoreCase(String email);
    List<User> findByHandle(String handle);
}