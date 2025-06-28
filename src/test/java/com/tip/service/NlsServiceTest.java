package com.tip.service;

import com.tip.dto.nls.NlsRequest;
import com.tip.dto.nls.NlsResponse;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NcModuleConfig;
import com.tip.service.nls.NlsSecurityValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.Map;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Test class for NlsService to verify core functionality.
 */
public class NlsServiceTest {
    
    @Mock
    private AiService aiService;
    
    @Mock
    private com.tip.repository.NlsHistoryRepository historyRepository;
    
    @Mock
    private com.tip.repository.NlsPromptRepository promptRepository;
    
    @Mock
    private NlsSecurityValidator securityValidator;
    
    private NlsService nlsService;
    private NcModuleConfig ncModuleConfig;
    
    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        
        // Create real NC module config for testing
        ncModuleConfig = new NcModuleConfig(promptRepository);
        List<ModuleConfig> moduleConfigs = List.of(ncModuleConfig);
        
        nlsService = new NlsService(
            aiService, 
            historyRepository, 
            promptRepository, 
            securityValidator, 
            moduleConfigs
        );
    }
    
    @Test
    void testServiceInitialization() {
        assertNotNull(nlsService);
        assertEquals(List.of("NC"), nlsService.getAvailableModules());
        assertTrue(nlsService.isModuleSupported("NC"));
        assertFalse(nlsService.isModuleSupported("INVALID"));
    }
    
    @Test
    void testNcModuleConfigFields() {
        assertEquals("NC", ncModuleConfig.getModuleType());
        
        Set<String> allowedFields = ncModuleConfig.getAllowedFields();
        assertTrue(allowedFields.contains("ncNumber"));
        assertTrue(allowedFields.contains("ncStatus"));
        assertTrue(allowedFields.contains("showLine"));
        
        Set<String> allowedOperators = ncModuleConfig.getAllowedOperators();
        assertTrue(allowedOperators.contains("="));
        assertTrue(allowedOperators.contains("!="));
        assertTrue(allowedOperators.contains("LIKE"));
    }
    
    @Test
    void testRequestValidation() {
        NlsRequest validRequest = new NlsRequest("Show high priority NCs", "NC", "123", "DEFAULT");
        assertDoesNotThrow(() -> validRequest.validate());
        
        NlsRequest invalidRequest = new NlsRequest("", "NC", "123", "DEFAULT");
        assertThrows(IllegalArgumentException.class, () -> invalidRequest.validate());
        
        NlsRequest invalidModule = new NlsRequest("test", "INVALID", "123", "DEFAULT");
        assertThrows(IllegalArgumentException.class, () -> invalidModule.validate());
    }
    
    @Test
    void testSecurityValidator() {
        Map<String, Object> validParams = Map.of(
            "ncStatus", "NEW",
            "ncPriority", "HIGH"
        );
        
        Set<String> allowedFields = Set.of("ncStatus", "ncPriority");
        Set<String> allowedOperators = Set.of("=", "!=");
        
        assertDoesNotThrow(() -> 
            securityValidator.validateQueryParams("NC", validParams, allowedFields, allowedOperators)
        );
    }
    
    @Test
    void testHealthStatus() {
        Map<String, Object> health = nlsService.getHealthStatus();
        assertNotNull(health);
        assertTrue(health.containsKey("availableModules"));
        assertTrue(health.containsKey("moduleCount"));
        assertEquals(1, health.get("moduleCount"));
    }
    
    @Test
    void testParseAiResponse() throws Exception {
        String validJson = """
            {
              "ncStatus": "NEW",
              "ncPriority": "HIGH"
            }
            """;
        
        Map<String, Object> parsed = ncModuleConfig.parseAiResponse(validJson);
        assertNotNull(parsed);
        assertEquals("NEW", parsed.get("ncStatus"));
        assertEquals("HIGH", parsed.get("ncPriority"));
    }
    
    @Test
    void testParseAiResponseWithMarkdown() throws Exception {
        String jsonWithMarkdown = """
            ```json
            {
              "ncStatus": "NEW",
              "ncPriority": "HIGH"
            }
            ```
            """;
        
        Map<String, Object> parsed = ncModuleConfig.parseAiResponse(jsonWithMarkdown);
        assertNotNull(parsed);
        assertEquals("NEW", parsed.get("ncStatus"));
        assertEquals("HIGH", parsed.get("ncPriority"));
    }
    
    @Test
    void testBusinessRuleValidation() {
        Map<String, Object> validParams = Map.of(
            "ncStatus", "NEW"
        );
        
        assertDoesNotThrow(() -> ncModuleConfig.validateBusinessRules(validParams));
        
        Map<String, Object> invalidStatus = Map.of(
            "ncStatus", "INVALID_STATUS"
        );
        
        assertThrows(IllegalArgumentException.class, () -> 
            ncModuleConfig.validateBusinessRules(invalidStatus)
        );
    }
}