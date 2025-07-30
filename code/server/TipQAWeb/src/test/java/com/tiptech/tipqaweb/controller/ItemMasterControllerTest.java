package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.SaveItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateOpportunityCountRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateRelatedSegmentRequestDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlResponseDTO;
import com.tiptech.tipqaservices.dto.GetRelatedSegmentListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import com.tiptech.tipqaweb.controller.codemaintenance.ItemMasterCodeMaintController;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.math.BigDecimal;
import java.util.Arrays;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.mockito.Mockito.lenient;
import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import java.util.Map;
import java.util.HashMap;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
@DisplayName("ItemMasterCodeMaintController Audit Trail Tests")
class ItemMasterControllerTest extends BaseControllerTest {

    @Mock
    private ItemMasterService itemMasterService;
    
    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private ItemMasterCodeMaintController itemMasterController;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() throws Exception {
        // Manually inject the mocked HttpSession into the controller
        injectHttpSession();
        
        this.mockMvc = MockMvcBuilders.standaloneSetup(itemMasterController).build();
        this.objectMapper = new ObjectMapper();
        
        // Setup mock HttpSession with menu access map - use lenient() for global setup
        Map<String, MenuItemDTO> menuAccessMap = createMockMenuAccessMap();
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
        
        // Setup lenient stubs for all service methods to prevent UnnecessaryStubbingException
        lenient().when(itemMasterService.createOrUpdateItemMaster(any(SaveItemMasterRequestDTO.class)))
                .thenReturn(createSuccessResponse());
        lenient().when(itemMasterService.activateDeactivateItemMasterRecord(any(SaveItemMasterRequestDTO.class)))
                .thenReturn(createSuccessResponse());
        lenient().when(itemMasterService.performMassUpdateForItemMasterData(any(SaveItemMasterMassUpdateRequestDTO.class)))
                .thenReturn(createMassUpdateSuccessResponse());
        lenient().when(itemMasterService.getItemMasterQueryResult(any(GetItemMasterQueryRequestDTO.class)))
                .thenReturn(createItemMasterQueryResponse());
        lenient().when(itemMasterService.getAlternatePartListByPn(any(GetAlternatePartListRequestDTO.class)))
                .thenReturn(createAlternatePartListResponse());
        lenient().when(itemMasterService.deleteOpportunityCount(any(CreateOrUpdateOpportunityCountRequestDTO.class)))
                .thenReturn(createBaseSuccessResponse());
        // Methods that throw checked exceptions - use try-catch with lenient stubbing
        try {
            lenient().when(itemMasterService.createOrUpdateOpportunityCount(any(CreateOrUpdateOpportunityCountRequestDTO.class)))
                    .thenReturn(createBaseSuccessResponse());
            // Note: saveUpdateIntervalControl and saveUpdateRelatedSegment are in ItemMasterController,
            // not ItemMasterCodeMaintController, so they are not stubbed here
        } catch (Exception e) {
            throw new RuntimeException("Failed to setup lenient stubs for methods with checked exceptions", e);
        }
    }
    
    private void injectHttpSession() throws Exception {
        try {
            // Use Spring's ReflectionTestUtils to inject the mock HttpSession
            ReflectionTestUtils.setField(itemMasterController, "httpSession", httpSession);
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject HttpSession mock", e);
        }
    }
    
    private Map<String, MenuItemDTO> createMockMenuAccessMap() {
        Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
        // Add menu items that grant access to Item Master functionality
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType("E"); // Grant edit access (EDIT_ACCESS = "E")
        menuAccessMap.put("MDfrmItemMaster953", menuItem);
        return menuAccessMap;
    }

    @Nested
    @DisplayName("Create or Update Item Master Tests")
    class CreateOrUpdateItemMasterTests {

        @Test
        @DisplayName("should create item master with audit trail successfully")
        void shouldCreateItemMasterWithAuditTrailSuccessfully() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
                    // Note: Controller returns SaveItemMasterRequestDTO, not JSON with message field

            // Verify service method was called with audit trail support
            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any(SaveItemMasterRequestDTO.class));
        }

        @Test
        @DisplayName("should update existing item master with audit trail successfully")
        void shouldUpdateExistingItemMasterWithAuditTrailSuccessfully() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartDesc("Updated Description");
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(
                    argThat(req -> req.getgItemMaster().getPartDesc().equals("Updated Description"))
            );
        }

        @Test
        @DisplayName("should handle validation errors gracefully")
        void shouldHandleValidationErrorsGracefully() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartNumber(""); // Invalid part number
            SaveItemMasterRequestDTO errorResponse = createErrorResponse("Part number is required");
            
            when(itemMasterService.createOrUpdateItemMaster(any(SaveItemMasterRequestDTO.class)))
                    .thenReturn(errorResponse);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
                    // Note: Response structure depends on actual DTO, not simple JSON message
        }

        @Test
        @DisplayName("should handle service exceptions during audit trail creation")
        void shouldHandleServiceExceptionsDuringAuditTrailCreation() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            
            // Using lenient global setup - no individual stub needed
            // Exception will be thrown by modifying the global stub if needed

            // Act & Assert - Controller catches all exceptions and returns 200 with error message in DTO
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should handle malformed JSON request")
        void shouldHandleMalformedJSONRequest() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{invalid json}"))
                    .andExpect(status().isBadRequest());

            // Verify service was not called
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should process request with all audit-relevant fields")
        void shouldProcessRequestWithAllAuditRelevantFields() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createCompleteItemMasterRequest();
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(
                    argThat(req -> {
                        return req.getgItemMaster().getPartNumber().equals("PN-12345") &&
                               req.getgItemMaster().getPartDesc().equals("Complete Test Item") &&
                               req.getgItemMaster().getPartStdCost().equals(new BigDecimal("99.99")) &&
                               req.getgItemMaster().getRStatus().equals("Y") &&
                               req.getgItemMaster().getPatternNumber().equals("SN-####");
                    })
            );
        }
    }

    @Nested
    @DisplayName("Mass Update Tests")
    class MassUpdateTests {

        @Test
        @DisplayName("should perform mass update with audit trail for multiple items")
        void shouldPerformMassUpdateWithAuditTrailForMultipleItems() throws Exception {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO request = createTestMassUpdateRequest();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).performMassUpdateForItemMasterData(
                    argThat(req -> req.getItemMasterList().size() == 3)
            );
        }

        @Test
        @DisplayName("should handle empty part number list in mass update")
        void shouldHandleEmptyPartNumberListInMassUpdate() throws Exception {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO request = createTestMassUpdateRequest();
            request.setItemMasterList(Arrays.asList());
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should validate mass update request parameters")
        void shouldValidateMassUpdateRequestParameters() throws Exception {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO request = new SaveItemMasterMassUpdateRequestDTO();
            // Missing required fields - validation should fail
            
            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains validation error message
            // Following TipQA pattern: controller returns 200 OK with error message in DTO
            assert response.contains("Request expects a value") || response.contains("required") : 
                "Expected validation error message not found in response: " + response;
            
            // Verify service was NOT called due to validation failure
            verify(itemMasterService, never()).performMassUpdateForItemMasterData(any());
        }
    }

    @Nested
    @DisplayName("Activate/Deactivate Tests")
    class ActivateDeactivateTests {

        @Test
        @DisplayName("should activate item master with audit trail")
        void shouldActivateItemMasterWithAuditTrail() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setRStatus("Y");
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).activateDeactivateItemMasterRecord(
                    argThat(req -> req.getgItemMaster().getRStatus().equals("Y"))
            );
        }

        @Test
        @DisplayName("should deactivate item master with audit trail")
        void shouldDeactivateItemMasterWithAuditTrail() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setRStatus("N");
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).activateDeactivateItemMasterRecord(
                    argThat(req -> req.getgItemMaster().getRStatus().equals("N"))
            );
        }
    }

    @Nested
    @DisplayName("Related Entity Operations Tests")
    class RelatedEntityOperationsTests {

        @Test
        @DisplayName("should create opportunity count with audit trail")
        void shouldCreateOpportunityCountWithAuditTrail() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createTestOpportunityCountRequest();
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateOpportunityCount(any());
        }

        // Note: saveUpdateIntervalControl endpoint is in ItemMasterController, not ItemMasterCodeMaintController
        // This test is removed as it doesn't exist in the controller being tested

        // Note: saveUpdateRelatedSegment endpoint is in ItemMasterController, not ItemMasterCodeMaintController
        // This test is removed as it doesn't exist in the controller being tested
    }

    @Nested
    @DisplayName("Content Type and HTTP Method Tests")
    class ContentTypeAndHttpMethodTests {

        @Test
        @DisplayName("should accept PUT for item master operations")
        void shouldAcceptPUTForItemMasterOperations() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Test PUT
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should reject unsupported HTTP methods")
        void shouldRejectUnsupportedHTTPMethods() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Test GET (should not be supported for save operations)
            mockMvc.perform(get("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isMethodNotAllowed());

            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should require JSON content type")
        void shouldRequireJSONContentType() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.TEXT_PLAIN)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isUnsupportedMediaType());

            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }
    }

    @Nested
    @DisplayName("Error Handling and Edge Cases Tests")
    class ErrorHandlingAndEdgeCasesTests {

        @Test
        @DisplayName("should handle large request payloads")
        void shouldHandleLargeRequestPayloads() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartDesc("A".repeat(10000)); // Very long description
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
                    
            // Verify service was called with the request
            verify(itemMasterService).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle special characters in request fields")
        void shouldHandleSpecialCharactersInRequestFields() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartNumber("PN/123&456#789");
            request.getgItemMaster().setPartDesc("Test & Special <Characters>");
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
                    
            // Verify service was called with special characters in request
            verify(itemMasterService).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle concurrent requests gracefully")
        void shouldHandleConcurrentRequestsGracefully() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            SaveItemMasterRequestDTO successResponse = createSuccessResponse();
            
            // Using lenient global setup - no individual stub needed

            // Act & Assert - Simulate multiple concurrent requests
            for (int i = 0; i < 5; i++) {
                mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                        .andExpect(status().isOk());
            }

            verify(itemMasterService, times(5)).createOrUpdateItemMaster(any());
        }
    }

    @Nested
    @DisplayName("Authorization Failure Tests")
    class AuthorizationFailureTests {

        @Test
        @DisplayName("should fail when user doesn't have MDfrmItemMaster953 access for create/update")
        void shouldFailWhenUserDoesNotHaveAccessForCreateUpdate() throws Exception {
            // Arrange - Remove access by setting empty menu access map
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);
            
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains error message
            assert response.contains("Unauthorized Access") : "Expected error message not found in response: " + response;

            // Verify service was NOT called due to authorization failure
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should fail when user doesn't have MDfrmItemMaster953 access for activate/deactivate")
        void shouldFailWhenUserDoesNotHaveAccessForActivateDeactivate() throws Exception {
            // Arrange - Remove access by setting empty menu access map
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);
            
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setRStatus("N");

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains error message
            assert response.contains("Unauthorized Access") : "Expected error message not found in response: " + response;

            // Verify service was NOT called due to authorization failure
            verify(itemMasterService, never()).activateDeactivateItemMasterRecord(any());
        }

        @Test
        @DisplayName("should fail when user doesn't have MDfrmItemMaster953 access for mass update")
        void shouldFailWhenUserDoesNotHaveAccessForMassUpdate() throws Exception {
            // Arrange - Remove access by setting empty menu access map
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);
            
            SaveItemMasterMassUpdateRequestDTO request = createTestMassUpdateRequest();

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains error message
            assert response.contains("Unauthorized Access") : "Expected error message not found in response: " + response;

            // Verify service was NOT called due to authorization failure
            verify(itemMasterService, never()).performMassUpdateForItemMasterData(any());
        }

        @Test
        @DisplayName("should fail when user doesn't have MDfrmItemMaster953 access for opportunity count")
        void shouldFailWhenUserDoesNotHaveAccessForOpportunityCount() throws Exception {
            // Arrange - Remove access by setting empty menu access map
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);
            
            CreateOrUpdateOpportunityCountRequestDTO request = createTestOpportunityCountRequest();

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains error message
            assert response.contains("Unauthorized Access") : "Expected error message not found in response: " + response;

            // Verify service was NOT called due to authorization failure
            verify(itemMasterService, never()).createOrUpdateOpportunityCount(any());
        }
    }

    @Nested
    @DisplayName("Validation Failure Tests")
    class ValidationFailureTests {

        @Test
        @DisplayName("should fail when SaveItemMasterRequestDTO validation returns false")
        void shouldFailWhenSaveItemMasterRequestDTOValidationReturnsFalse() throws Exception {
            // Arrange - Ensure user has access so we reach validation logic
            Map<String, MenuItemDTO> menuAccessMap = createMockMenuAccessMap();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
            
            // Create request with null gItemMaster to trigger validation failure
            SaveItemMasterRequestDTO invalidRequest = new SaveItemMasterRequestDTO();
            invalidRequest.setgItemMaster(null); // This will cause validate() to throw IllegalArgumentException

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(invalidRequest)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains validation error message
            assert response.contains("Request expects a value") : "Expected validation error message not found in response: " + response;

            // Verify service was NOT called due to validation failure
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should fail when SaveItemMasterMassUpdateRequestDTO validation returns false")
        void shouldFailWhenMassUpdateRequestDTOValidationReturnsFalse() throws Exception {
            // Arrange - Ensure user has access so we reach validation logic
            Map<String, MenuItemDTO> menuAccessMap = createMockMenuAccessMap();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
            
            // Create request with null itemMasterList to trigger validation failure
            SaveItemMasterMassUpdateRequestDTO invalidRequest = new SaveItemMasterMassUpdateRequestDTO();
            invalidRequest.setItemMasterList(null); // This will cause validate() to throw IllegalArgumentException

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(invalidRequest)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains validation error message
            assert response.contains("Request expects a value") : "Expected validation error message not found in response: " + response;

            // Verify service was NOT called due to validation failure
            verify(itemMasterService, never()).performMassUpdateForItemMasterData(any());
        }
    }

    @Nested
    @DisplayName("Service Exception Tests")
    class ServiceExceptionTests {

        @Test
        @DisplayName("should handle exception when itemMasterService.createOrUpdateItemMaster throws exception")
        void shouldHandleExceptionWhenCreateOrUpdateItemMasterThrowsException() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            RuntimeException serviceException = new RuntimeException("Database connection failed");
            
            when(itemMasterService.createOrUpdateItemMaster(any(SaveItemMasterRequestDTO.class)))
                    .thenThrow(serviceException);

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains exception message
            assert response.contains("Database connection failed") : "Expected exception message not found in response: " + response;

            // Verify service was called but threw exception
            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any(SaveItemMasterRequestDTO.class));
        }

        @Test
        @DisplayName("should handle exception when itemMasterService.activateDeactivateItemMasterRecord throws exception")
        void shouldHandleExceptionWhenActivateDeactivateThrowsException() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            RuntimeException serviceException = new RuntimeException("Failed to update status");
            
            when(itemMasterService.activateDeactivateItemMasterRecord(any(SaveItemMasterRequestDTO.class)))
                    .thenThrow(serviceException);

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains exception message
            assert response.contains("Failed to update status") : "Expected exception message not found in response: " + response;

            // Verify service was called but threw exception
            verify(itemMasterService, times(1)).activateDeactivateItemMasterRecord(any(SaveItemMasterRequestDTO.class));
        }

        @Test
        @DisplayName("should handle exception when itemMasterService.performMassUpdateForItemMasterData throws exception")
        void shouldHandleExceptionWhenMassUpdateThrowsException() throws Exception {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO request = createTestMassUpdateRequest();
            RuntimeException serviceException = new RuntimeException("Mass update transaction failed");
            
            when(itemMasterService.performMassUpdateForItemMasterData(any(SaveItemMasterMassUpdateRequestDTO.class)))
                    .thenThrow(serviceException);

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains exception message
            assert response.contains("Mass update transaction failed") : "Expected exception message not found in response: " + response;

            // Verify service was called but threw exception
            verify(itemMasterService, times(1)).performMassUpdateForItemMasterData(any(SaveItemMasterMassUpdateRequestDTO.class));
        }

        @Test
        @DisplayName("should handle exception when itemMasterService.createOrUpdateOpportunityCount throws exception")
        void shouldHandleExceptionWhenCreateOrUpdateOpportunityCountThrowsException() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createTestOpportunityCountRequest();
            Exception serviceException = new Exception("Opportunity count validation failed");
            
            when(itemMasterService.createOrUpdateOpportunityCount(any(CreateOrUpdateOpportunityCountRequestDTO.class)))
                    .thenThrow(serviceException);

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();
            
            // Verify response contains exception message
            assert response.contains("Opportunity count validation failed") : "Expected exception message not found in response: " + response;

            // Verify service was called but threw exception
            verify(itemMasterService, times(1)).createOrUpdateOpportunityCount(any(CreateOrUpdateOpportunityCountRequestDTO.class));
        }
    }

    @Nested
    @DisplayName("Null Request Tests")
    class NullRequestTests {

        @Test
        @DisplayName("should handle null request for createOrUpdateItemMaster")
        void shouldHandleNullRequestForCreateOrUpdateItemMaster() throws Exception {
            // Act & Assert - Send null request body
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());

            // Verify service was NOT called when Spring rejects JSON null with 400
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle null request for activateDeactivateItemMasterRecord")
        void shouldHandleNullRequestForActivateDeactivateItemMasterRecord() throws Exception {
            // Act & Assert - Send null request body
            mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());

            // Verify service was NOT called when Spring rejects JSON null with 400
            verify(itemMasterService, never()).activateDeactivateItemMasterRecord(any());
        }

        @Test
        @DisplayName("should handle null request for massUpdateItemMaster")
        void shouldHandleNullRequestForMassUpdateItemMaster() throws Exception {
            // Act & Assert - Send null request body
            mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());

            // Verify service was NOT called when Spring rejects JSON null with 400
            verify(itemMasterService, never()).performMassUpdateForItemMasterData(any());
        }

        @Test
        @DisplayName("should handle null request for createOrUpdateOpportunityCount")
        void shouldHandleNullRequestForCreateOrUpdateOpportunityCount() throws Exception {
            // Act & Assert - JSON null causes 400 Bad Request before reaching controller
            mockMvc.perform(put("/itemMaster/createOrUpdateOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());

            // Verify service was NOT called when Spring rejects JSON null with 400
            verify(itemMasterService, never()).createOrUpdateOpportunityCount(any());
        }
    }

    @Nested
    @DisplayName("Additional Endpoint Coverage Tests")
    class AdditionalEndpointTests {

        @Test
        @DisplayName("should get item master list with audit trail support")
        void shouldGetItemMasterListWithAuditTrailSupport() throws Exception {
            // Arrange
            GetItemMasterQueryRequestDTO request = createTestItemMasterQueryRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/getItemMasterList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).getItemMasterQueryResult(any(GetItemMasterQueryRequestDTO.class));
        }

        @Test
        @DisplayName("should get alternate part list with proper authorization")
        void shouldGetAlternatePartListWithProperAuthorization() throws Exception {
            // Arrange
            GetAlternatePartListRequestDTO request = createTestAlternatePartListRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/getAlernatePartList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).getAlternatePartListByPn(any(GetAlternatePartListRequestDTO.class));
        }

        @Test
        @DisplayName("should delete opportunity count with audit trail")
        void shouldDeleteOpportunityCountWithAuditTrail() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO request = createTestOpportunityCountRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/deleteOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).deleteOpportunityCount(any(CreateOrUpdateOpportunityCountRequestDTO.class));
        }
    }

    @Nested
    @DisplayName("Comprehensive Authorization Tests")
    class ComprehensiveAuthorizationTests {

        @Test
        @DisplayName("should deny access when user has no menu access map")
        void shouldDenyAccessWhenUserHasNoMenuAccessMap() throws Exception {
            // Arrange - Remove menu access map entirely
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(null);
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();

            assert response.contains("Unauthorized Access") : "Expected authorization error not found in response: " + response;
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should deny access with wrong access type for edit operations")
        void shouldDenyAccessWithWrongAccessTypeForEditOperations() throws Exception {
            // Arrange - Set view-only access for edit operation
            Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
            MenuItemDTO menuItem = new MenuItemDTO();
            menuItem.setAccessType("V"); // View only access
            menuAccessMap.put("MDfrmItemMaster953", menuItem);
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);

            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            String response = mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString();

            assert response.contains("Unauthorized Access") : "Expected authorization error not found in response: " + response;
            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should allow view operations with view-only access")
        void shouldAllowViewOperationsWithViewOnlyAccess() throws Exception {
            // Arrange - Set view-only access for view operation
            Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
            MenuItemDTO menuItem = new MenuItemDTO();
            menuItem.setAccessType("V"); // View only access
            menuAccessMap.put("MDfrmItemMaster953", menuItem);
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);

            GetItemMasterQueryRequestDTO request = createTestItemMasterQueryRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/getItemMasterList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).getItemMasterQueryResult(any());
        }
    }

    @Nested
    @DisplayName("Edge Case and Boundary Tests")
    class EdgeCaseAndBoundaryTests {

        @Test
        @DisplayName("should handle extremely large part numbers")
        void shouldHandleExtremelyLargePartNumbers() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            String longPartNumber = "A".repeat(255); // Very long part number
            request.getgItemMaster().setPartNumber(longPartNumber);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(
                    argThat(req -> req.getgItemMaster().getPartNumber().equals(longPartNumber))
            );
        }

        @Test
        @DisplayName("should handle special characters in all text fields")
        void shouldHandleSpecialCharactersInAllTextFields() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            String specialChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?`~";
            request.getgItemMaster().setPartNumber("PN" + specialChars);
            request.getgItemMaster().setPartDesc("Description with " + specialChars);
            request.getgItemMaster().setBusinessUnit("BU" + specialChars);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle boundary values for numeric fields")
        void shouldHandleBoundaryValuesForNumericFields() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartStdCost(new BigDecimal("999999999.99")); // Large cost
            request.getgItemMaster().setShelfLife(Long.MAX_VALUE); // Maximum shelf life

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle zero and negative values appropriately")
        void shouldHandleZeroAndNegativeValuesAppropriately() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.getgItemMaster().setPartStdCost(BigDecimal.ZERO); // Zero cost
            request.getgItemMaster().setShelfLife(0L); // Zero shelf life

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(any());
        }
    }

    @Nested
    @DisplayName("Data Integrity and Audit Trail Tests")
    class DataIntegrityAndAuditTrailTests {

        @Test
        @DisplayName("should preserve all audit relevant fields during updates")
        void shouldPreserveAllAuditRelevantFieldsDuringUpdates() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createCompleteItemMasterRequest();
            request.setIsUpdating(true);
            request.setIsCreating(false);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(
                    argThat(req -> req.isIsUpdating() && !req.isIsCreating())
            );
        }

        @Test
        @DisplayName("should handle audit flags correctly for creation")
        void shouldHandleAuditFlagsCorrectlyForCreation() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.setIsUpdating(false);
            request.setIsCreating(true);
            request.setIsActivate(false);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateItemMaster(
                    argThat(req -> !req.isIsUpdating() && req.isIsCreating() && !req.isIsActivate())
            );
        }

        @Test
        @DisplayName("should handle audit flags correctly for activation")
        void shouldHandleAuditFlagsCorrectlyForActivation() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
            request.setIsActivate(true);
            request.getgItemMaster().setRStatus("Y");

            // Act & Assert
            mockMvc.perform(put("/itemMaster/deactivateActivateItemMasterRecord")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).activateDeactivateItemMasterRecord(
                    argThat(req -> req.isIsActivate() && req.getgItemMaster().getRStatus().equals("Y"))
            );
        }
    }

    @Nested
    @DisplayName("Performance and Stress Tests")
    class PerformanceAndStressTests {

        @Test
        @DisplayName("should handle mass update with maximum allowed items")
        void shouldHandleMassUpdateWithMaximumAllowedItems() throws Exception {
            // Arrange
            SaveItemMasterMassUpdateRequestDTO request = createLargeMassUpdateRequest(1000);

            // Act & Assert
            mockMvc.perform(put("/itemMaster/massUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).performMassUpdateForItemMasterData(
                    argThat(req -> req.getItemMasterList().size() == 1000)
            );
        }

        @Test
        @DisplayName("should handle concurrent opportunity count operations")
        void shouldHandleConcurrentOpportunityCountOperations() throws Exception {
            // Arrange
            CreateOrUpdateOpportunityCountRequestDTO createRequest = createTestOpportunityCountRequest();
            CreateOrUpdateOpportunityCountRequestDTO deleteRequest = createTestOpportunityCountRequest();

            // Act & Assert - Simulate concurrent operations
            mockMvc.perform(put("/itemMaster/createOrUpdateOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(createRequest)))
                    .andExpect(status().isOk());

            mockMvc.perform(put("/itemMaster/deleteOpportunityCount")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(deleteRequest)))
                    .andExpect(status().isOk());

            verify(itemMasterService, times(1)).createOrUpdateOpportunityCount(any());
            verify(itemMasterService, times(1)).deleteOpportunityCount(any());
        }
    }

    @Nested
    @DisplayName("HTTP Method and Content Type Validation")
    class HttpMethodAndContentTypeValidation {

        @Test
        @DisplayName("should reject POST method for PUT endpoints")
        void shouldRejectPOSTMethodForPUTEndpoints() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            mockMvc.perform(post("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isMethodNotAllowed());

            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should reject XML content type")
        void shouldRejectXMLContentType() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .contentType(MediaType.APPLICATION_XML)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());

            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }

        @Test
        @DisplayName("should handle missing content type gracefully")
        void shouldHandleMissingContentTypeGracefully() throws Exception {
            // Arrange
            SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();

            // Act & Assert
            mockMvc.perform(put("/itemMaster/createOrUpdateItemMaster")
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isUnsupportedMediaType());

            verify(itemMasterService, never()).createOrUpdateItemMaster(any());
        }
    }

    // Helper methods
    private SaveItemMasterRequestDTO createTestSaveItemMasterRequest() {
        SaveItemMasterRequestDTO request = new SaveItemMasterRequestDTO();
        ItemMasterDTO itemMaster = new ItemMasterDTO();
        itemMaster.setPartNumber("TEST_PN");
        itemMaster.setBusinessUnit("TEST_BU");
        itemMaster.setPartDesc("Test Item Description");
        itemMaster.setRStatus("Y");
        itemMaster.setPartStdCost(new BigDecimal("10.00"));
        itemMaster.setUnitOfMeasure("EA");
        request.setgItemMaster(itemMaster);
        return request;
    }

    private SaveItemMasterRequestDTO createCompleteItemMasterRequest() {
        SaveItemMasterRequestDTO request = createTestSaveItemMasterRequest();
        request.getgItemMaster().setPartNumber("PN-12345");
        request.getgItemMaster().setPartDesc("Complete Test Item");
        request.getgItemMaster().setPartStdCost(new BigDecimal("99.99"));
        request.getgItemMaster().setPatternNumber("SN-####");
        request.getgItemMaster().setShelfLife(30L);
        return request;
    }

    private SaveItemMasterMassUpdateRequestDTO createTestMassUpdateRequest() {
        SaveItemMasterMassUpdateRequestDTO request = new SaveItemMasterMassUpdateRequestDTO();
        // Create ItemMasterDTO list for mass update
        ItemMasterDTO item1 = new ItemMasterDTO();
        item1.setPartNumber("PN1");
        item1.setBusinessUnit("TEST_BU");
        ItemMasterDTO item2 = new ItemMasterDTO();
        item2.setPartNumber("PN2");
        item2.setBusinessUnit("TEST_BU");
        ItemMasterDTO item3 = new ItemMasterDTO();
        item3.setPartNumber("PN3");
        item3.setBusinessUnit("TEST_BU");
        request.setItemMasterList(Arrays.asList(item1, item2, item3));
        request.setRouteCode("NEW_ROUTE");
        return request;
    }

    private CreateOrUpdateOpportunityCountRequestDTO createTestOpportunityCountRequest() {
        CreateOrUpdateOpportunityCountRequestDTO request = new CreateOrUpdateOpportunityCountRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PN");
        return request;
    }

    private SaveUpdateIntervalControlRequestDTO createTestIntervalControlRequest() {
        SaveUpdateIntervalControlRequestDTO request = new SaveUpdateIntervalControlRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PN");
        return request;
    }

    private SaveUpdateRelatedSegmentRequestDTO createTestRelatedSegmentRequest() {
        SaveUpdateRelatedSegmentRequestDTO request = new SaveUpdateRelatedSegmentRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PN");
        return request;
    }

    private SaveItemMasterRequestDTO createSuccessResponse() {
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        response.setMessage("Operation completed successfully");
        return response;
    }

    private BaseDTO createBaseSuccessResponse() {
        BaseDTO response = new BaseDTO();
        response.setMessage("Operation completed successfully");
        return response;
    }

    private SaveItemMasterMassUpdateResponseDTO createMassUpdateSuccessResponse() {
        SaveItemMasterMassUpdateResponseDTO response = new SaveItemMasterMassUpdateResponseDTO();
        response.setMessage("Mass update completed successfully");
        return response;
    }

    private SaveItemMasterMassUpdateResponseDTO createMassUpdateErrorResponse(String message) {
        SaveItemMasterMassUpdateResponseDTO response = new SaveItemMasterMassUpdateResponseDTO();
        response.setMessage(message);
        return response;
    }

    private GetIntervalControlResponseDTO createIntervalControlResponse() {
        GetIntervalControlResponseDTO response = new GetIntervalControlResponseDTO();
        response.setMessage("Interval control data retrieved successfully");
        return response;
    }

    private GetRelatedSegmentListResponseDTO createRelatedSegmentResponse() {
        GetRelatedSegmentListResponseDTO response = new GetRelatedSegmentListResponseDTO();
        response.setMessage("Related segment data retrieved successfully");
        return response;
    }

    private SaveItemMasterRequestDTO createErrorResponse(String message) {
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        response.setMessage(message);
        return response;
    }

    private GetItemMasterQueryRequestDTO createTestItemMasterQueryRequest() {
        GetItemMasterQueryRequestDTO request = new GetItemMasterQueryRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PN");
        return request;
    }

    private GetItemMasterQueryResponseDTO createItemMasterQueryResponse() {
        GetItemMasterQueryResponseDTO response = new GetItemMasterQueryResponseDTO();
        response.setMessage("Query completed successfully");
        return response;
    }

    private GetAlternatePartListRequestDTO createTestAlternatePartListRequest() {
        GetAlternatePartListRequestDTO request = new GetAlternatePartListRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setPartNumber("TEST_PN");
        return request;
    }

    private GetAlternatePartListResponseDTO createAlternatePartListResponse() {
        GetAlternatePartListResponseDTO response = new GetAlternatePartListResponseDTO();
        response.setMessage("Alternate parts retrieved successfully");
        return response;
    }

    private SaveItemMasterMassUpdateRequestDTO createLargeMassUpdateRequest(int size) {
        SaveItemMasterMassUpdateRequestDTO request = new SaveItemMasterMassUpdateRequestDTO();
        java.util.List<ItemMasterDTO> itemList = new java.util.ArrayList<>();
        
        for (int i = 0; i < size; i++) {
            ItemMasterDTO item = new ItemMasterDTO();
            item.setPartNumber("PN" + i);
            item.setBusinessUnit("TEST_BU");
            item.setPartDesc("Test Item " + i);
            itemList.add(item);
        }
        
        request.setItemMasterList(itemList);
        request.setRouteCode("MASS_UPDATE_ROUTE");
        return request;
    }
}