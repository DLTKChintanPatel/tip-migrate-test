package com.tiptech.tipqaservices.test;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * Base class for service layer unit tests.
 * Provides common setup and utilities for testing business logic.
 */
@ExtendWith(MockitoExtension.class)
@ExtendWith(TcIdLoggingExtension.class)
@Tag("unit")
public abstract class BaseServiceTest {
    
    @BeforeEach
    void baseSetUp() {
        // Common setup for service tests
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
    
    /**
     * Helper method to create test work order
     */
    protected String getTestWorkOrder() {
        return "WO123456";
    }
    
    /**
     * Helper method to create test part number
     */
    protected String getTestPartNumber() {
        return "PN123456";
    }
    
    /**
     * Helper method to create test serial number
     */
    protected String getTestSerialNumber() {
        return "SN123456";
    }
}