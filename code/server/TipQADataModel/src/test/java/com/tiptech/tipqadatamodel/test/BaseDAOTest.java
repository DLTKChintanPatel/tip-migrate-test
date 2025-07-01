package com.tiptech.tipqadatamodel.test;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.mockito.Mockito.when;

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
    
    @BeforeEach
    void setupMocks() {
        when(sessionFactory.getCurrentSession()).thenReturn(session);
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