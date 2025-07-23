package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.LookupService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import jakarta.servlet.http.HttpSession;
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

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@DisplayName("LookupController Pagination Tests")
class LookupControllerPaginationTest extends BaseControllerTest {

    @Mock
    private LookupService lookupService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private LookupController lookupController;
    private ObjectMapper objectMapper;
    private FindFormPoListRequestDTO testRequest;
    private FindFormPoListResponseDTO testResponse;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(lookupController).build();
        objectMapper = new ObjectMapper();

        // Create test request
        testRequest = new FindFormPoListRequestDTO();
        testRequest.setBusinessUnit("TEST_BU");
        testRequest.setPoNumber("PO123");
        testRequest.setRequireTotalCount(true);

        // Create test response
        testResponse = new FindFormPoListResponseDTO();
        List<RiPoLineItemDTO> mockPoLineItems = new ArrayList<>();
        
        RiPoLineItemDTO item1 = new RiPoLineItemDTO();
        item1.setPoNumber("PO123");
        item1.setReleaseNum(1L);
        item1.setPoLine(1L);
        item1.setPartNumber("PART123");
        item1.setSupplier("SUPPLIER1");
        item1.setBusinessUnit("TEST_BU");
        mockPoLineItems.add(item1);
        
        RiPoLineItemDTO item2 = new RiPoLineItemDTO();
        item2.setPoNumber("PO124");
        item2.setReleaseNum(1L);
        item2.setPoLine(1L);
        item2.setPartNumber("PART124");
        item2.setSupplier("SUPPLIER2");
        item2.setBusinessUnit("TEST_BU");
        mockPoLineItems.add(item2);

        testResponse.setPoLineItemList(mockPoLineItems);
        testResponse.setTotalCount(50L);

        // Set up lenient stubs for common service calls
        lenient().when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(testResponse);
    }

    @Nested
    @DisplayName("Successful Pagination Endpoint Tests")
    class SuccessfulPaginationEndpointTests {

        @Test
        @DisplayName("should return paginated PO results with status 200")
        void shouldReturnPaginatedPoResultsWithStatus200() throws Exception {
            // Arrange
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            // Verify service was called
            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle request with all search parameters")
        void shouldHandleRequestWithAllSearchParameters() throws Exception {
            // Arrange
            testRequest.setPoNumber("PO123");
            testRequest.setPartNumber("PART456");
            testRequest.setSupplier("SUPPLIER789");
            testRequest.setReleaseNumber(2L);
            testRequest.setPoLineNumber(3L);
            testRequest.setPartGroup("GROUP1");
            testRequest.setCommodityCode("COMM123");
            testRequest.setRouteCode("ROUTE456");
            testRequest.setSiteCode("SITE789");
            testRequest.setRequireTotalCount(true);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle request without total count requirement")
        void shouldHandleRequestWithoutTotalCountRequirement() throws Exception {
            // Arrange
            testRequest.setRequireTotalCount(false);
            testResponse.setTotalCount(null);
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                    .thenReturn(testResponse);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle request with pagination parameters")
        void shouldHandleRequestWithPaginationParameters() throws Exception {
            // Arrange
            testRequest.setSkipRows(10L);
            testRequest.setTakeRows(25L);
            testRequest.setRequireTotalCount(true);
            
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "10");
            loadOptions.put("take", "25");
            loadOptions.put("requireTotalCount", "true");
            testRequest.setLoadOptions(loadOptions);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should handle service exception and return error response")
        void shouldHandleServiceExceptionAndReturnErrorResponse() throws Exception {
            // Arrange
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                    .thenThrow(new RuntimeException("Database connection failed"));
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk()); // TipQA pattern: exceptions return 200 with error in response

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle null request and return error response")
        void shouldHandleNullRequestAndReturnErrorResponse() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest()); // Null JSON content causes 400 Bad Request
        }

        @Test
        @DisplayName("should handle request validation failure")
        void shouldHandleRequestValidationFailure() throws Exception {
            // Arrange - Create request that will fail validation (null business unit)
            FindFormPoListRequestDTO invalidRequest = new FindFormPoListRequestDTO();
            invalidRequest.setBusinessUnit(null); // This should cause validation to fail
            invalidRequest.setPoNumber("PO123");
            
            String requestJson = objectMapper.writeValueAsString(invalidRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk()); // TipQA pattern: validation failures return 200 with empty response
        }

        @Test
        @DisplayName("should handle malformed JSON request")
        void shouldHandleMalformedJsonRequest() throws Exception {
            // Arrange
            String malformedJson = "{\"businessUnit\":\"TEST_BU\",\"poNumber\":"; // Incomplete JSON

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(malformedJson))
                    .andExpect(status().isBadRequest()); // Malformed JSON should return 400
        }
    }

    @Nested
    @DisplayName("HTTP Method and Path Tests")
    class HttpMethodAndPathTests {

        @Test
        @DisplayName("should only accept PUT requests")
        void shouldOnlyAcceptPutRequests() throws Exception {
            // Arrange
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert - Test that GET is not allowed
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isMethodNotAllowed());
        }

        @Test
        @DisplayName("should respond to correct endpoint path")
        void shouldRespondToCorrectEndpointPath() throws Exception {
            // Arrange
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert - Verify correct path
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            // Test wrong path returns 404
            mockMvc.perform(put("/find/getPoNumberWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isNotFound());
        }

        @Test
        @DisplayName("should require JSON content type")
        void shouldRequireJsonContentType() throws Exception {
            // Arrange
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert - Test with wrong content type
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.TEXT_PLAIN)
                    .content(requestJson))
                    .andExpect(status().isUnsupportedMediaType());
        }
    }

    @Nested
    @DisplayName("Edge Case Response Tests")
    class EdgeCaseResponseTests {

        @Test
        @DisplayName("should handle empty result list")
        void shouldHandleEmptyResultList() throws Exception {
            // Arrange
            FindFormPoListResponseDTO emptyResponse = new FindFormPoListResponseDTO();
            emptyResponse.setPoLineItemList(new ArrayList<>());
            emptyResponse.setTotalCount(0L);
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                    .thenReturn(emptyResponse);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle large result sets")
        void shouldHandleLargeResultSets() throws Exception {
            // Arrange
            FindFormPoListResponseDTO largeResponse = new FindFormPoListResponseDTO();
            List<RiPoLineItemDTO> largeList = new ArrayList<>();
            
            // Create 100 mock items
            for (int i = 1; i <= 100; i++) {
                RiPoLineItemDTO item = new RiPoLineItemDTO();
                item.setPoNumber("PO" + i);
                item.setReleaseNum(1L);
                item.setPoLine(1L);
                item.setPartNumber("PART" + i);
                item.setSupplier("SUPPLIER" + i);
                item.setBusinessUnit("TEST_BU");
                largeList.add(item);
            }
            
            largeResponse.setPoLineItemList(largeList);
            largeResponse.setTotalCount(50000L);
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                    .thenReturn(largeResponse);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle special characters in PO data")
        void shouldHandleSpecialCharactersInPoData() throws Exception {
            // Arrange
            FindFormPoListResponseDTO specialResponse = new FindFormPoListResponseDTO();
            List<RiPoLineItemDTO> specialItems = new ArrayList<>();
            
            RiPoLineItemDTO item = new RiPoLineItemDTO();
            item.setPoNumber("PO-123/ABC_XYZ");
            item.setReleaseNum(1L);
            item.setPoLine(1L);
            item.setPartNumber("PART-456/DEF_GHI");
            item.setSupplier("SUPPLIER & CO. LTD.");
            item.setBusinessUnit("TEST_BU");
            specialItems.add(item);
            
            specialResponse.setPoLineItemList(specialItems);
            specialResponse.setTotalCount(1L);
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                    .thenReturn(specialResponse);
            
            String requestJson = objectMapper.writeValueAsString(testRequest);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(requestJson))
                    .andExpect(status().isOk());

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }
    }
}