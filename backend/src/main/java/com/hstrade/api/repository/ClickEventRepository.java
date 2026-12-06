package com.hstrade.api.repository;

import com.hstrade.api.entity.ClickEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface ClickEventRepository extends JpaRepository<ClickEvent, Long> {

    @Query("""
        select c.elementId as elementId, count(c) as total
        from ClickEvent c
        where c.createdAt between :from and :to
        group by c.elementId
        order by count(c) desc
    """)
    List<TopElementRow> findTopElements(@Param("from") Instant from, @Param("to") Instant to);

    @Query("""
        select c.page as page, count(c) as total
        from ClickEvent c
        where c.createdAt between :from and :to
        group by c.page
        order by count(c) desc
    """)
    List<PageRow> findByPage(@Param("from") Instant from, @Param("to") Instant to);

    long countByCreatedAtBetween(Instant from, Instant to);

    interface TopElementRow { String getElementId(); Long getTotal(); }
    interface PageRow       { String getPage();      Long getTotal(); }
}
