package com.tiptech.tipqadatamodel.test;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

/**
 * Base class for integration tests in the Data Model layer.
 * Provides Spring context and database integration setup.
 */
@SpringJUnitConfig(TestConfiguration.class)
@ActiveProfiles("test")
@Transactional
@Tag("integration")
public abstract class BaseIntegrationTest {
    
    @BeforeEach
    void baseSetUp() {
        // Common setup for integration tests
        setupTestData();
    }
    
    @AfterEach
    void baseTearDown() {
        // Clean up after each test
        cleanupTestData();
    }
    
    /**
     * Override in subclasses to set up test-specific data
     */
    protected void setupTestData() {
        // Default implementation - override in subclasses
    }
    
    /**
     * Override in subclasses to clean up test-specific data
     */
    protected void cleanupTestData() {
        // Default implementation - override in subclasses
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