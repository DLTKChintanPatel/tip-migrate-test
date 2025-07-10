package com.tiptech.tipqadatamodel.test;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.hibernate.query.criteria.HibernateCriteriaBuilder;
import org.hibernate.query.criteria.JpaPredicate;
import org.hibernate.query.criteria.JpaInPredicate;

import static org.mockito.Mockito.when;
import static org.mockito.Mockito.lenient;
import static org.mockito.ArgumentMatchers.*;

/**
 * Base class for DAO unit tests.
 * Provides mocked Hibernate Session and SessionFactory.
 */
@ExtendWith(MockitoExtension.class)
@Tag("unit")
public abstract class BaseDAOTest {
    
    @Mock
    protected SessionFactory sessionFactory;
    
    @Mock
    protected Session session;
    
    @Mock
    protected HibernateCriteriaBuilder criteriaBuilder;
    
    @Mock
    protected JpaPredicate predicate;
    
    @Mock
    @SuppressWarnings("rawtypes")
    protected JpaInPredicate inPredicate;
    
    @BeforeEach
    void setupMocks() {
        lenient().when(sessionFactory.getCurrentSession()).thenReturn(session);
        lenient().when(session.getCriteriaBuilder()).thenReturn(criteriaBuilder);
        
        // Mock criteria builder predicate creation for BaseDAO
        lenient().when(criteriaBuilder.equal(any(), any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.notEqual(any(), any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.in(any())).thenReturn(inPredicate);
        lenient().when(inPredicate.value(any())).thenReturn(inPredicate);
        lenient().when(criteriaBuilder.and(any(JpaPredicate[].class))).thenReturn(predicate);
        lenient().when(criteriaBuilder.or(any(JpaPredicate[].class))).thenReturn(predicate);
        lenient().when(criteriaBuilder.like(any(), anyString())).thenReturn(predicate);
        lenient().when(criteriaBuilder.greaterThan(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.lessThan(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.greaterThanOrEqualTo(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.lessThanOrEqualTo(any(), (Comparable) any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.isNull(any())).thenReturn(predicate);
        lenient().when(criteriaBuilder.isNotNull(any())).thenReturn(predicate);
    }
    
    /**
     * Helper method to create test business unit
     */
    protected String getTestBusinessUnit() {
        return "TEST_BU";
    }
    
    /**
     * Helper method to create test login ID
     */
    protected String getTestLoginId() {
        return "test_user";
    }
}