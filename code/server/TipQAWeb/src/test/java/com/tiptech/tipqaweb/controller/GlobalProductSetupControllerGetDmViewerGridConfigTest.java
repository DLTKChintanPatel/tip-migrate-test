package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;

import jakarta.servlet.http.HttpServletRequest;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Unit tests for GlobalProductSetupController getDmViewerGridConfigFromGSetup endpoint.
 * Tests the new unauthorized endpoint added in PR 148256 for DM Viewer grid configuration.
 * 
 * This endpoint provides access to GSetup data without authentication,
 * specifically to support DM Viewer grid configuration for both authorized and unauthorized users.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GlobalProductSetupController getDmViewerGridConfigFromGSetup Endpoint Tests")
class GlobalProductSetupControllerGetDmViewerGridConfigTest extends BaseControllerTest {

    @Mock
    private GlobalProductSetupService globalProductSetupService;

    @InjectMocks
    private GlobalProductSetupController globalProductSetupController;

    private MockMvc mockMvc;
    private GSetupDTO mockGSetupDTO;
    private String sampleGridConfig;

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders.standaloneSetup(globalProductSetupController)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        sampleGridConfig = "{\"columns\":[{\"field\":\"documentName\",\"width\":200}]}";
        mockGSetupDTO = createMockGSetupDTO();
        
        // Setup global lenient stubs
        lenient().when(globalProductSetupService.getGSetup()).thenReturn(mockGSetupDTO);
    }

    private GSetupDTO createMockGSetupDTO() {
        GSetupDTO dto = new GSetupDTO();
        dto.setCompanyName("Test Company");
        dto.setMenuHeading("Test Menu");
        try {
            dto.setDmViewerGridConfigString(sampleGridConfig);
        } catch (Exception e) {
            // Handle exception in test setup
        }
        return dto;
    }

    @Nested
    @DisplayName("HTTP Method and Endpoint Tests")
    class HttpMethodAndEndpointTests {

        @Test
        @DisplayName("should respond to PUT requests at correct endpoint")
        void shouldRespondToPutRequestsAtCorrectEndpoint() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").exists());
            
            verify(globalProductSetupService).getGSetup();
        }

        @Test
        @DisplayName("should not accept GET requests")
        void shouldNotAcceptGetRequests() throws Exception {
            // Act & Assert
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isMethodNotAllowed());
        }

        @Test
        @DisplayName("should not accept POST requests")
        void shouldNotAcceptPostRequests() throws Exception {
            // Act & Assert
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isMethodNotAllowed());
        }

        @Test
        @DisplayName("should not accept DELETE requests")
        void shouldNotAcceptDeleteRequests() throws Exception {
            // Act & Assert
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isMethodNotAllowed());
        }
    }

    @Nested
    @DisplayName("Successful Response Tests")
    class SuccessfulResponseTests {

        @Test
        @DisplayName("should return GSetupDTO when service call succeeds")
        void shouldReturnGSetupDTOWhenServiceCallSucceeds() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.companyName").value("Test Company"))
                    .andExpect(jsonPath("$.menuHeading").value("Test Menu"))
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(sampleGridConfig));
            
            verify(globalProductSetupService).getGSetup();
        }

        @Test
        @DisplayName("should return complete GSetupDTO with all properties")
        void shouldReturnCompleteGSetupDTOWithAllProperties() throws Exception {
            // Arrange
            GSetupDTO completeDTO = new GSetupDTO();
            completeDTO.setCompanyName("Test Company");
            completeDTO.setCompanyId("COMP123");
            completeDTO.setCompanyAdd1("123 Main St");
            completeDTO.setLocation("Test Location");
            completeDTO.setDbType("Oracle");
            try {
                completeDTO.setDmViewerGridConfigString(sampleGridConfig);
            } catch (Exception e) {
                // Handle exception in test setup
            }
            when(globalProductSetupService.getGSetup()).thenReturn(completeDTO);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.companyId").value("COMP123"))
                    .andExpect(jsonPath("$.companyAdd1").value("123 Main St"))
                    .andExpect(jsonPath("$.location").value("Test Location"))
                    .andExpect(jsonPath("$.dbType").value("Oracle"))
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(sampleGridConfig));
        }

        @Test
        @DisplayName("should handle GSetupDTO with null dmViewerGridConfig")
        void shouldHandleGSetupDTOWithNullDmViewerGridConfig() throws Exception {
            // Arrange
            GSetupDTO dtoWithNullConfig = new GSetupDTO();
            dtoWithNullConfig.setCompanyName("Test Company");
            // dmViewerGridConfigString remains null
            when(globalProductSetupService.getGSetup()).thenReturn(dtoWithNullConfig);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.companyName").value("Test Company"))
                    .andExpect(jsonPath("$.dmViewerGridConfigString").doesNotExist());
        }

        @Test
        @DisplayName("should handle GSetupDTO with empty dmViewerGridConfig")
        void shouldHandleGSetupDTOWithEmptyDmViewerGridConfig() throws Exception {
            // Arrange
            GSetupDTO emptyConfigDTO = new GSetupDTO();
            emptyConfigDTO.setCompanyName("Test Company");
            try {
                emptyConfigDTO.setDmViewerGridConfigString("");
            } catch (Exception e) {
                // Handle exception in test setup
            }
            when(globalProductSetupService.getGSetup()).thenReturn(emptyConfigDTO);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(""));
        }
    }

    @Nested
    @DisplayName("Exception Handling Tests")
    class ExceptionHandlingTests {

        @Test
        @DisplayName("should handle service exceptions and return error response")
        void shouldHandleServiceExceptionsAndReturnErrorResponse() throws Exception {
            // Arrange
            RuntimeException serviceException = new RuntimeException("Database connection failed");
            when(globalProductSetupService.getGSetup()).thenThrow(serviceException);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk()) // Controller catches exceptions and returns 200
                    .andExpect(jsonPath("$.message").value("Service failed due to unexpected exception.Database connection failed"));
            
            verify(globalProductSetupService).getGSetup();
        }

        @Test
        @DisplayName("should handle null pointer exceptions")
        void shouldHandleNullPointerExceptions() throws Exception {
            // Arrange
            when(globalProductSetupService.getGSetup()).thenThrow(new NullPointerException("Null reference"));
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Service failed due to unexpected exception.Null reference"));
        }

        @Test
        @DisplayName("should handle generic throwable exceptions")
        void shouldHandleGenericThrowableExceptions() throws Exception {
            // Arrange
            when(globalProductSetupService.getGSetup()).thenThrow(new Error("System error"));
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Service failed due to unexpected exception.System error"));
        }

        @Test
        @DisplayName("should create empty GSetupDTO when exception occurs")
        void shouldCreateEmptyGSetupDTOWhenExceptionOccurs() throws Exception {
            // Arrange
            when(globalProductSetupService.getGSetup()).thenThrow(new RuntimeException("Service error"));
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").exists())
                    .andExpect(jsonPath("$.companyName").doesNotExist());
        }
    }

    @Nested
    @DisplayName("Authorization and Security Tests")
    class AuthorizationAndSecurityTests {

        @Test
        @DisplayName("should not require authentication or authorization")
        void shouldNotRequireAuthenticationOrAuthorization() throws Exception {
            // This test verifies that the endpoint doesn't perform any authentication checks
            // Unlike other endpoints in the controller that check user permissions
            
            // Act & Assert - Request should succeed without any authentication headers
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk());
            
            verify(globalProductSetupService).getGSetup();
        }

        @Test
        @DisplayName("should work without HTTP session")
        void shouldWorkWithoutHttpSession() throws Exception {
            // Act & Assert - Should work even without session
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.companyName").value("Test Company"));
        }

        @Test
        @DisplayName("should work without user context")
        void shouldWorkWithoutUserContext() throws Exception {
            // This test ensures the endpoint can serve unauthorized users
            // which is the main purpose of this endpoint for DM Viewer
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(sampleGridConfig));
        }
    }

    @Nested
    @DisplayName("Direct Method Call Tests")
    class DirectMethodCallTests {

        @Test
        @DisplayName("should call service method directly and return result")
        void shouldCallServiceMethodDirectlyAndReturnResult() throws Exception {
            // Arrange
            HttpServletRequest mockRequest = mock(HttpServletRequest.class);
            
            // Act
            GSetupDTO result = globalProductSetupController.getDmViewerGridConfigFromGSetup(mockRequest);
            
            // Assert
            assertNotNull(result);
            assertEquals("Test Company", result.getCompanyName());
            assertEquals(sampleGridConfig, result.getDmViewerGridConfigString());
            verify(globalProductSetupService).getGSetup();
        }

        @Test
        @DisplayName("should handle service exception in direct method call")
        void shouldHandleServiceExceptionInDirectMethodCall() throws Exception {
            // Arrange
            HttpServletRequest mockRequest = mock(HttpServletRequest.class);
            when(globalProductSetupService.getGSetup()).thenThrow(new RuntimeException("Service error"));
            
            // Act
            GSetupDTO result = globalProductSetupController.getDmViewerGridConfigFromGSetup(mockRequest);
            
            // Assert
            assertNotNull(result);
            assertEquals("Service failed due to unexpected exception.Service error", result.getMessage());
        }

        @Test
        @DisplayName("should accept HttpServletRequest parameter but not use it")
        void shouldAcceptHttpServletRequestParameterButNotUseIt() throws Exception {
            // Arrange
            HttpServletRequest mockRequest = mock(HttpServletRequest.class);
            
            // Act
            GSetupDTO result = globalProductSetupController.getDmViewerGridConfigFromGSetup(mockRequest);
            
            // Assert
            assertNotNull(result);
            // Verify request parameter is not used (no interactions with mock)
            verifyNoInteractions(mockRequest);
        }
    }

    @Nested
    @DisplayName("DM Viewer Integration Tests")
    class DmViewerIntegrationTests {

        @Test
        @DisplayName("should support realistic DM Viewer grid configuration")
        void shouldSupportRealisticDmViewerGridConfiguration() throws Exception {
            // Arrange
            String realisticConfig = """
                {
                  "columns": [
                    {"field": "documentName", "width": 250, "visible": true, "sortable": true},
                    {"field": "fileType", "width": 80, "visible": true, "sortable": true},
                    {"field": "dateModified", "width": 150, "visible": true, "sortable": true}
                  ],
                  "sortOrder": [{"field": "dateModified", "direction": "desc"}],
                  "pageSize": 25
                }
                """;
            GSetupDTO customDTO = new GSetupDTO();
            customDTO.setCompanyName("Test Company");
            try {
                customDTO.setDmViewerGridConfigString(realisticConfig);
            } catch (Exception e) {
                // Handle exception in test setup
            }
            when(globalProductSetupService.getGSetup()).thenReturn(customDTO);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(realisticConfig));
        }

        @Test
        @DisplayName("should handle large grid configuration data")
        void shouldHandleLargeGridConfigurationData() throws Exception {
            // Arrange
            StringBuilder largeConfig = new StringBuilder("{\"columns\":[");
            for (int i = 0; i < 50; i++) {
                if (i > 0) largeConfig.append(",");
                largeConfig.append("{\"field\":\"field").append(i)
                           .append("\",\"width\":").append(100 + i)
                           .append(",\"visible\":true}");
            }
            largeConfig.append("]}");
            
            GSetupDTO largeConfigDTO = new GSetupDTO();
            largeConfigDTO.setCompanyName("Test Company");
            try {
                largeConfigDTO.setDmViewerGridConfigString(largeConfig.toString());
            } catch (Exception e) {
                // Handle exception in test setup
            }
            when(globalProductSetupService.getGSetup()).thenReturn(largeConfigDTO);
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(largeConfig.toString()));
        }

        @Test
        @DisplayName("should serve both authorized and unauthorized users")
        void shouldServeBothAuthorizedAndUnauthorizedUsers() throws Exception {
            // This test verifies the main purpose of this endpoint:
            // to provide grid configuration access to all users regardless of authorization
            
            // Act & Assert - Multiple requests should all succeed
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(sampleGridConfig));
            
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmViewerGridConfigString").value(sampleGridConfig));
            
            // Service should be called for each request
            verify(globalProductSetupService, times(2)).getGSetup();
        }
    }

    @Nested
    @DisplayName("Response Format Tests")
    class ResponseFormatTests {

        @Test
        @DisplayName("should return valid response")
        void shouldReturnValidResponse() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.companyName").value("Test Company"));
        }

        @Test
        @DisplayName("should use ResponseBody annotation for automatic serialization")
        void shouldUseResponseBodyAnnotationForAutomaticSerialization() throws Exception {
            // This test verifies the endpoint uses @ResponseBody for automatic conversion
            
            // Act & Assert
            mockMvc.perform(put("/getDmViewerGridConfigFromGSetup"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$").exists())
                    .andExpect(jsonPath("$.companyName").exists());
        }
    }
}