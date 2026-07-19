package com.maria.volunteerhub.repository;

import com.maria.volunteerhub.entity.Event;
import com.maria.volunteerhub.enums.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EventRepository extends JpaRepository<Event,Long> {
    List<Event> findByNgoId(Long ngoId);

    long countByNgoId(Long ngoId);

    long countByNgoIdAndStatus(Long ngoId, EventStatus status);

    long countByStatus(EventStatus status);
}
