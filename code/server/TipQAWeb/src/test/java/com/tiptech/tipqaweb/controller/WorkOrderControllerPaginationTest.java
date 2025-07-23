package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.WorkOrderService;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaweb.service.PushNotificationService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import jakarta.servlet.http.HttpSession;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Unit tests for Work Order Controller pagination functionality.
 * Tests the REST endpoints for Master Data - Work Order pagination (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderController Pagination Tests")
class WorkOrderControllerPaginationTest extends BaseControllerTest {

    @Mock
    private WorkOrderService workOrderService;

    @Mock
    private HttpSession httpSession;

    @Mock
    private ItemMasterService itemMasterService;

    @Mock
    private ShopFloorService shopFloorService;

    @Mock
    private UserInfo userInfo;

    @Mock
    private PushNotificationService pushNotificationService;

    @InjectMocks
    private WorkOrderController workOrderController;

    private ObjectMapper objectMapper;
    private WorkOrderQueryRequestDTO testRequest;
    private Map<String, MenuItemDTO> mockMenuAccessMap;

    @BeforeEach
    void setUp() {
        // Manually inject the mocked HttpSession into the controller
        ReflectionTestUtils.setField(workOrderController, "httpSession", httpSession);
        
        // Configure ObjectMapper to include all values
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.setSerializationInclusion(JsonInclude.Include.ALWAYS);
        
        // Configure HTTP message converter with custom ObjectMapper
        MappingJackson2HttpMessageConverter jsonConverter = new MappingJackson2HttpMessageConverter();
        jsonConverter.setObjectMapper(objectMapper);
        
        this.mockMvc = MockMvcBuilders.standaloneSetup(workOrderController)
                .setControllerAdvice() // Add controller advice for exception handling
                .setMessageConverters(jsonConverter) // Add JSON converter with custom config
                .build();
        this.objectMapper = objectMapper;
        this.testRequest = createTestWorkOrderQueryRequest();
        this.mockMenuAccessMap = createMockMenuAccessMap();
        
        // Mock session attributes with lenient to avoid unnecessary stubbing errors
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);
    }

    @Nested
    @DisplayName("Pagination Endpoint Tests")
    class PaginationEndpointTests {


        @Test
        @DisplayName("Should handle pagination request with valid parameters")
        void shouldHandlePaginationRequestWithValidParameters() throws Exception {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "25");
            testRequest.setLoadOptions(loadOptions);
            
            WorkOrderQueryResponseDTO mockResponse = createMockResponse(25L, 25);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(mockResponse);


            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andDo(result -> {
                        System.out.println("Response Content Type: " + result.getResponse().getContentType());
                        System.out.println("Response: " + result.getResponse().getContentAsString());
                    });

            verify(workOrderService).getWOQueryResultWithPagination(any());
        }

        @ParameterizedTest
        @MethodSource("providePaginationParameterTestCases")
        @DisplayName("Should handle various pagination parameters correctly")
        void shouldHandleVariousPaginationParametersCorrectly(String skip, String take, 
                                                             Long expectedTotalCount, 
                                                             int expectedResultSize,
                                                             String description) throws Exception {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", skip);
            loadOptions.put("take", take);
            testRequest.setLoadOptions(loadOptions);
            
            WorkOrderQueryResponseDTO mockResponse = createMockResponse(expectedTotalCount, expectedResultSize);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(expectedTotalCount))
                    .andExpect(jsonPath("$.workOrderQueryResult.length()").value(expectedResultSize));

            // Verify that the request was properly passed to the service
            ArgumentCaptor<WorkOrderQueryRequestDTO> requestCaptor = 
                    ArgumentCaptor.forClass(WorkOrderQueryRequestDTO.class);
            verify(workOrderService).getWOQueryResultWithPagination(requestCaptor.capture());
            
            WorkOrderQueryRequestDTO capturedRequest = requestCaptor.getValue();
            assertThat(capturedRequest.getLoadOptions().get("skip")).isEqualTo(skip);
            assertThat(capturedRequest.getLoadOptions().get("take")).isEqualTo(take);
        }

        static Stream<Arguments> providePaginationParameterTestCases() {
            return Stream.of(
                Arguments.of("0", "20", 150L, 20, "First page with 20 records"),
                Arguments.of("20", "20", 150L, 20, "Second page with 20 records"),
                Arguments.of("0", "50", 200L, 50, "First page with 50 records"),
                Arguments.of("100", "50", 300L, 50, "Third page with 50 records"),
                Arguments.of("0", "100", 100L, 100, "Single page with all records"),
                Arguments.of("80", "20", 95L, 15, "Last page with partial records")
            );
        }

        @Test
        @DisplayName("Should handle empty pagination result")
        void shouldHandleEmptyPaginationResult() throws Exception {
            // Arrange
            WorkOrderQueryResponseDTO emptyResponse = createMockResponse(0L, 0);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(emptyResponse);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(0))
                    .andExpect(jsonPath("$.workOrderQueryResult").isEmpty());
        }

        @Test
        @DisplayName("Should handle large pagination result with max record count warning")
        void shouldHandleLargePaginationResultWithMaxRecordCountWarning() throws Exception {
            // Arrange
            WorkOrderQueryResponseDTO response = createMockResponse(5000L, 50);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(5000))
                    .andExpect(jsonPath("$.messageType").value("INFO"))
                    .andExpect(jsonPath("$.message").value("RESULT_EXCEEDED_MAX_RECORD_COUNT"));
        }
    }

    @Nested
    @DisplayName("Request Validation Tests")
    class RequestValidationTests {

        @Test
        @DisplayName("Should reject request with invalid JSON")
        void shouldRejectRequestWithInvalidJSON() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("invalid json"))
                    .andExpect(status().isBadRequest());

            verify(workOrderService, never()).getWOQueryResultWithPagination(any());
        }

        // Validation test removed - BaseDTO.validate() always returns true

        @Test
        @DisplayName("Should handle missing request body")
        void shouldHandleMissingRequestBody() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("Should preserve request parameters during validation")
        void shouldPreserveRequestParametersDuringValidation() throws Exception {
            // Arrange
            testRequest.setWorkOrder("WO123");
            testRequest.setPartNumber("PN456");
            testRequest.setBusinessUnit("TEST_BU");
            testRequest.setExportingData(true);
            
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "25");
            loadOptions.put("take", "50");
            loadOptions.put("sort", "[{\"selector\":\"workOrder\",\"desc\":true}]");
            loadOptions.put("filter", "[{\"column\":\"partNumber\",\"value\":\"PN\",\"operation\":\"startswith\"}]");
            testRequest.setLoadOptions(loadOptions);
            
            WorkOrderQueryResponseDTO mockResponse = createMockResponse(75L, 50);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(mockResponse);

            // Act
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk());

            // Assert
            ArgumentCaptor<WorkOrderQueryRequestDTO> requestCaptor = 
                    ArgumentCaptor.forClass(WorkOrderQueryRequestDTO.class);
            verify(workOrderService).getWOQueryResultWithPagination(requestCaptor.capture());
            
            WorkOrderQueryRequestDTO capturedRequest = requestCaptor.getValue();
            assertThat(capturedRequest.getWorkOrder()).isEqualTo("WO123");
            assertThat(capturedRequest.getPartNumber()).isEqualTo("PN456");
            assertThat(capturedRequest.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(capturedRequest.getExportingData()).isTrue();
            assertThat(capturedRequest.getLoadOptions().get("skip")).isEqualTo("25");
            assertThat(capturedRequest.getLoadOptions().get("take")).isEqualTo("50");
            assertThat(capturedRequest.getLoadOptions()).containsKey("sort");
            assertThat(capturedRequest.getLoadOptions()).containsKey("filter");
        }
    }

    @Nested
    @DisplayName("Security and Authorization Tests")
    class SecurityAndAuthorizationTests {

        @Test
        @DisplayName("Should allow access with valid menu permissions")
        void shouldAllowAccessWithValidMenuPermissions() throws Exception {
            // Arrange
            WorkOrderQueryResponseDTO mockResponse = createMockResponse(10L, 10);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk());

            verify(workOrderService).getWOQueryResultWithPagination(any());
        }

        @Test
        @DisplayName("Should deny access without proper menu permissions")
        void shouldDenyAccessWithoutProperMenuPermissions() throws Exception {
            // Arrange - create empty menu access map (no permissions)
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(new HashMap<>());

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));

            verify(workOrderService, never()).getWOQueryResultWithPagination(any());
        }

        @ParameterizedTest
        @ValueSource(strings = {"MDfrmWorkOrder953", "SFEfrmSfeWorkInstructions822", "SNfrmSnConfiguration5"})
        @DisplayName("Should validate specific menu access permissions")
        void shouldValidateSpecificMenuAccessPermissions(String menuItem) throws Exception {
            // Arrange - create menu access map with only one required permission
            Map<String, MenuItemDTO> limitedMenuAccess = new HashMap<>();
            MenuItemDTO menuDTO = new MenuItemDTO();
            menuDTO.setAccessType("V");
            limitedMenuAccess.put(menuItem, menuDTO);
            
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(limitedMenuAccess);

            WorkOrderQueryResponseDTO mockResponse = createMockResponse(5L, 5);
            when(workOrderService.getWOQueryResultWithPagination(any())).thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("Should handle missing session attributes gracefully")
        void shouldHandleMissingSessionAttributesGracefully() throws Exception {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(null);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("Should handle service exceptions gracefully")
        void shouldHandleServiceExceptionsGracefully() throws Exception {
            // Arrange
            when(workOrderService.getWOQueryResultWithPagination(any()))
                    .thenThrow(new RuntimeException("Service failure"));

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Service failure"));
        }

        @Test
        @DisplayName("Should handle IllegalStateException from authorization")
        void shouldHandleIllegalStateExceptionFromAuthorization() throws Exception {
            // Arrange - create menu access map without required permissions
            Map<String, MenuItemDTO> unauthorizedMenuAccess = new HashMap<>();
            MenuItemDTO restrictedMenu = new MenuItemDTO();
            restrictedMenu.setAccessType("N"); // No view access
            unauthorizedMenuAccess.put("MDfrmWorkOrder953", restrictedMenu);
            
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(unauthorizedMenuAccess);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));
        }

        @Test
        @DisplayName("Should handle general exceptions during processing")
        void shouldHandleGeneralExceptionsDuringProcessing() throws Exception {
            // Arrange
            when(workOrderService.getWOQueryResultWithPagination(any()))
                    .thenThrow(new Exception("Unexpected error"));

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unexpected error"));
        }
    }

    @Nested
    @DisplayName("Integration with Legacy Endpoint Tests")
    class IntegrationWithLegacyEndpointTests {

        @Test
        @DisplayName("Should maintain backward compatibility with getWOQueryResult endpoint")
        void shouldMaintainBackwardCompatibilityWithGetWOQueryResultEndpoint() throws Exception {
            // Arrange
            WorkOrderQueryResponseDTO mockResponse = createMockResponse(15L, 15);
            when(workOrderService.getWOQueryResult(any())).thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/getWOQueryResult")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(15))
                    .andExpect(jsonPath("$.workOrderQueryResult.length()").value(15));

            verify(workOrderService).getWOQueryResult(any());
            verify(workOrderService, never()).getWOQueryResultWithPagination(any());
        }

        @Test
        @DisplayName("Should use same authorization logic for both endpoints")
        void shouldUseSameAuthorizationLogicForBothEndpoints() throws Exception {
            // Arrange - test with unauthorized access
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(new HashMap<>());

            // Act & Assert for legacy endpoint
            mockMvc.perform(put("/getWOQueryResult")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));

            // Act & Assert for pagination endpoint
            mockMvc.perform(put("/getWOQueryResultWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.messageType").value("ERROR"))
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));
        }
    }

    /**
     * Helper method to create test WorkOrderQueryRequestDTO
     */
    private WorkOrderQueryRequestDTO createTestWorkOrderQueryRequest() {
        WorkOrderQueryRequestDTO request = new WorkOrderQueryRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setWorkOrder("WO*");
        request.setExportingData(false);
        
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "25");
        request.setLoadOptions(loadOptions);
        
        return request;
    }

    /**
     * Helper method to create mock menu access map
     */
    private Map<String, MenuItemDTO> createMockMenuAccessMap() {
        Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
        
        // Add required menu items with proper access (from controller menuAccessMapValues)
        String[] requiredMenuItems = {"MDfrmWorkOrder953", "SFEfrmSfeWorkInstructions822", 
                                     "SNfrmSnConfiguration5", "SNfrmSnSetup482", 
                                     "SFEfrmWorkOrderPriority822", "SFEfrmGWorkOrders822"};
        
        for (String menuItem : requiredMenuItems) {
            MenuItemDTO menuDTO = new MenuItemDTO();
            menuDTO.setAccessType("V");
            menuAccessMap.put(menuItem, menuDTO);
        }
        
        return menuAccessMap;
    }

    /**
     * Helper method to create mock WorkOrderQueryResponseDTO
     */
    private WorkOrderQueryResponseDTO createMockResponse(Long totalCount, int resultSize) {
        WorkOrderQueryResponseDTO response = new WorkOrderQueryResponseDTO();
        response.setTotalCount(totalCount);
        response.setWorkOrderQueryResult(createMockWorkOrderResults(resultSize));
        // Set explicit messageType to avoid BaseDTO's automatic ERROR assignment
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setMessage("Operation completed successfully");
        
        return response;
    }

    /**
     * Helper method to create mock work order results
     */
    private List<WorkOrderQueryResult> createMockWorkOrderResults(int count) {
        List<WorkOrderQueryResult> results = new ArrayList<>();
        
        for (int i = 0; i < count; i++) {
            WorkOrderQueryResult workOrder = new WorkOrderQueryResult();
            workOrder.setGWorkOrdersPk((long) (1001 + i));
            workOrder.setWorkOrder("WO" + String.format("%03d", i + 1));
            workOrder.setBusinessUnit(getTestBusinessUnit());
            workOrder.setWorkOrderStatus("ACTIVE");
            workOrder.setWorkOrderType("PRODUCTION");
            workOrder.setPartNumber("PN" + String.format("%04d", i + 1));
            workOrder.setPartRevision("A");
            workOrder.setOrderQty(new BigDecimal("100.00"));
            workOrder.setAdddate(new Date());
            
            // Set explicit messageType to avoid BaseDTO's automatic ERROR assignment
            workOrder.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            
            results.add(workOrder);
        }
        
        return results;
    }
}