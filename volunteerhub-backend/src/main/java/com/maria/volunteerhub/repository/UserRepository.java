package com.maria.volunteerhub.repository;

import com.maria.volunteerhub.entity.User;
import com.maria.volunteerhub.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    long countByRole(Role role);
    List<User> findByRole(Role role);
}
