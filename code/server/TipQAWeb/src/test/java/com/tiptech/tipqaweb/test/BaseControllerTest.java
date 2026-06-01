package com.tiptech.tipqaweb.test;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

/**
 * Base class for controller unit tests.
 * Provides MockMvc setup for testing REST endpoints without full Spring context.
 */
@ExtendWith(MockitoExtension.class)
@ExtendWith(TcIdLoggingExtension.class)
@Tag("unit")
public abstract class BaseControllerTest {
    
    protected MockMvc mockMvc;
    
    @BeforeEach
    void baseSetUp() {
        // Override in subclasses to set up MockMvc with specific controller
        // Example: this.mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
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
     * Helper method to create test authorization header
     */
    protected String getTestAuthHeader() {
        return "Bearer test_token";
    }
}