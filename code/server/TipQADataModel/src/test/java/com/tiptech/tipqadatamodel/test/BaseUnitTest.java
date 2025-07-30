package com.tiptech.tipqadatamodel.test;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * Base class for unit tests in the Data Model layer.
 * Provides common setup and utilities for fast, isolated tests.
 */
@ExtendWith(MockitoExtension.class)
@Tag("unit")
public abstract class BaseUnitTest {
    
    @BeforeEach
    void baseSetUp() {
        // Common setup for all unit tests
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