package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.LookupService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;

import java.util.*;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@DisplayName("LookupController Pagination Tests")
class LookupControllerPaginationEnhancedTest extends BaseControllerTest {

    @Mock
    private LookupService lookupService;
    
    @InjectMocks
    private LookupController lookupController;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        this.objectMapper = new ObjectMapper();
        this.mockMvc = MockMvcBuilders.standaloneSetup(lookupController)
            .setMessageConverters(new MappingJackson2HttpMessageConverter(objectMapper))
            .build();
    }

    @Nested
    @DisplayName("getPoNumberPerModuleWithPagination Endpoint Tests")
    class GetPoNumberPerModuleWithPaginationEndpointTests {

        @Test
        @DisplayName("should return successful response when valid request is provided")
        void shouldReturnSuccessfulResponseWhenValidRequestProvided() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();
            FindFormPoListResponseDTO mockResponse = createMockResponse(50L, 2);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.totalCount").value(50))
                    .andExpect(jsonPath("$.poLineItemList").isArray())
                    .andExpect(jsonPath("$.poLineItemList.length()").value(2))
                    .andExpect(jsonPath("$.poLineItemList[0].poNumber").value("PO001"))
                    .andExpect(jsonPath("$.poLineItemList[1].poNumber").value("PO002"));

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle request with pagination parameters")
        void shouldHandleRequestWithPaginationParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createRequestWithPagination();
            FindFormPoListResponseDTO mockResponse = createMockResponse(100L, 10);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100))
                    .andExpect(jsonPath("$.poLineItemList.length()").value(10));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                req.getLoadOptions() != null && 
                "20".equals(req.getLoadOptions().get("take")) &&
                "40".equals(req.getLoadOptions().get("skip"))
            ));
        }

        @Test
        @DisplayName("should handle request with sorting parameters")
        void shouldHandleRequestWithSortingParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createRequestWithSorting();
            FindFormPoListResponseDTO mockResponse = createMockResponse(25L, 5);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(25))
                    .andExpect(jsonPath("$.poLineItemList.length()").value(5));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                req.getLoadOptions() != null && 
                req.getLoadOptions().containsKey("sort")
            ));
        }

        @Test
        @DisplayName("should handle request with filtering parameters")
        void shouldHandleRequestWithFilteringParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createRequestWithFiltering();
            FindFormPoListResponseDTO mockResponse = createMockResponse(15L, 3);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(15))
                    .andExpect(jsonPath("$.poLineItemList.length()").value(3));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                req.getLoadOptions() != null && 
                req.getLoadOptions().containsKey("filter")
            ));
        }

        @Test
        @DisplayName("should handle export data request")
        void shouldHandleExportDataRequest() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createExportRequest();
            FindFormPoListResponseDTO mockResponse = createMockResponse(1000L, 1000);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(1000))
                    .andExpect(jsonPath("$.poLineItemList.length()").value(1000));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                req.getExportingData() != null && req.getExportingData()
            ));
        }

        @Test
        @DisplayName("should return empty response when no data found")
        void shouldReturnEmptyResponseWhenNoDataFound() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();
            FindFormPoListResponseDTO mockResponse = createEmptyResponse();
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(0))
                    .andExpect(jsonPath("$.poLineItemList").isArray())
                    .andExpect(jsonPath("$.poLineItemList.length()").value(0));

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should preserve all DTO fields in response")
        void shouldPreserveAllDTOFieldsInResponse() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();
            FindFormPoListResponseDTO mockResponse = createDetailedMockResponse();
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.poLineItemList[0].poNumber").value("PO123"))
                    .andExpect(jsonPath("$.poLineItemList[0].releaseNum").value(1))
                    .andExpect(jsonPath("$.poLineItemList[0].poLine").value(1))
                    .andExpect(jsonPath("$.poLineItemList[0].partNumber").value("PART123"))
                    .andExpect(jsonPath("$.poLineItemList[0].supplier").value("SUPPLIER123"))
                    .andExpect(jsonPath("$.poLineItemList[0].routeCode").value("ROUTE123"))
                    .andExpect(jsonPath("$.poLineItemList[0].businessUnit").value("BU1"))
                    .andExpect(jsonPath("$.poLineItemList[0].commodity").value("COMM123"))
                    .andExpect(jsonPath("$.poLineItemList[0].partGroup").value("GROUP123"))
                    .andExpect(jsonPath("$.poLineItemList[0].siteCode").value("SITE123"))
                    .andExpect(jsonPath("$.poLineItemList[0].partRevision").value("REV123"));
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should return error response when request is null")
        void shouldReturnErrorResponseWhenRequestIsNull() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());

            verify(lookupService, never()).getPoNumberPerModuleWithPagination(any());
        }

        @Test
        @DisplayName("should return error response when request validation fails")
        void shouldReturnErrorResponseWhenRequestValidationFails() throws Exception {
            // Arrange
            FindFormPoListRequestDTO invalidRequest = new FindFormPoListRequestDTO();
            // Missing business unit will cause validation to fail

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(invalidRequest)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").exists())
                    .andExpect(jsonPath("$.messageType").value("ERROR"));

            verify(lookupService, never()).getPoNumberPerModuleWithPagination(any());
        }

        @Test
        @DisplayName("should return error response when service throws exception")
        void shouldReturnErrorResponseWhenServiceThrowsException() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Database connection failed"))
                    .andExpect(jsonPath("$.messageType").value("ERROR"));

            verify(lookupService).getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class));
        }

        @Test
        @DisplayName("should handle malformed JSON request")
        void shouldHandleMalformedJSONRequest() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{ invalid json }"))
                    .andExpect(status().isBadRequest());

            verify(lookupService, never()).getPoNumberPerModuleWithPagination(any());
        }

        @Test
        @DisplayName("should handle missing content type")
        void shouldHandleMissingContentType() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isUnsupportedMediaType());

            verify(lookupService, never()).getPoNumberPerModuleWithPagination(any());
        }

        @Test
        @DisplayName("should handle wrong HTTP method")
        void shouldHandleWrongHTTPMethod() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createValidRequest();

            // Act & Assert
            mockMvc.perform(get("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isMethodNotAllowed());

            verify(lookupService, never()).getPoNumberPerModuleWithPagination(any());
        }
    }

    @Nested
    @DisplayName("Request Parameter Validation Tests")
    class RequestParameterValidationTests {

        @Test
        @DisplayName("should accept request with all optional parameters")
        void shouldAcceptRequestWithAllOptionalParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createCompleteRequest();
            FindFormPoListResponseDTO mockResponse = createMockResponse(10L, 1);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(10));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                "TEST_BU".equals(req.getBusinessUnit()) &&
                "PO123".equals(req.getPoNumber()) &&
                "PART123".equals(req.getPartNumber()) &&
                "SUPPLIER123".equals(req.getSupplier())
            ));
        }

        @Test
        @DisplayName("should accept request with minimal required parameters")
        void shouldAcceptRequestWithMinimalRequiredParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = new FindFormPoListRequestDTO();
            request.setBusinessUnit("MINIMAL_BU");
            FindFormPoListResponseDTO mockResponse = createMockResponse(5L, 1);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(5));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                "MINIMAL_BU".equals(req.getBusinessUnit())
            ));
        }

        @Test
        @DisplayName("should handle request with numeric parameters")
        void shouldHandleRequestWithNumericParameters() throws Exception {
            // Arrange
            FindFormPoListRequestDTO request = createRequestWithNumericParams();
            FindFormPoListResponseDTO mockResponse = createMockResponse(3L, 1);
            
            when(lookupService.getPoNumberPerModuleWithPagination(any(FindFormPoListRequestDTO.class)))
                .thenReturn(mockResponse);

            // Act & Assert
            mockMvc.perform(put("/find/getPoNumberPerModuleWithPagination")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(3));

            verify(lookupService).getPoNumberPerModuleWithPagination(argThat(req -> 
                req.getPoLineNumber() == 1L &&
                req.getReleaseNumber() == 2L
            ));
        }
    }

    // Helper Methods
    private FindFormPoListRequestDTO createValidRequest() {
        FindFormPoListRequestDTO request = new FindFormPoListRequestDTO();
        request.setBusinessUnit("TEST_BU");
        request.setExportingData(false);
        request.setRequireTotalCount(true);
        return request;
    }

    private FindFormPoListRequestDTO createRequestWithPagination() {
        FindFormPoListRequestDTO request = createValidRequest();
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("take", "20");
        loadOptions.put("skip", "40");
        request.setLoadOptions(loadOptions);
        return request;
    }

    private FindFormPoListRequestDTO createRequestWithSorting() {
        FindFormPoListRequestDTO request = createValidRequest();
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("sort", "[{\"selector\":\"poNumber\",\"desc\":false}]");
        request.setLoadOptions(loadOptions);
        return request;
    }

    private FindFormPoListRequestDTO createRequestWithFiltering() {
        FindFormPoListRequestDTO request = createValidRequest();
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("filter", "[\"poNumber\",\"contains\",\"PO001\"]");
        request.setLoadOptions(loadOptions);
        return request;
    }

    private FindFormPoListRequestDTO createExportRequest() {
        FindFormPoListRequestDTO request = createValidRequest();
        request.setExportingData(true);
        return request;
    }

    private FindFormPoListRequestDTO createCompleteRequest() {
        FindFormPoListRequestDTO request = createValidRequest();
        request.setPoNumber("PO123");
        request.setPartNumber("PART123");
        request.setSupplier("SUPPLIER123");
        request.setPartGroup("GROUP123");
        request.setCommodityCode("COMM123");
        request.setRouteCode("ROUTE123");
        request.setSiteCode("SITE123");
        return request;
    }

    private FindFormPoListRequestDTO createRequestWithNumericParams() {
        FindFormPoListRequestDTO request = createValidRequest();
        request.setPoLineNumber(1L);
        request.setReleaseNumber(2L);
        return request;
    }

    private FindFormPoListResponseDTO createMockResponse(Long totalCount, int itemCount) {
        FindFormPoListResponseDTO response = new FindFormPoListResponseDTO();
        response.setTotalCount(totalCount);
        
        List<RiPoLineItemDTO> items = new ArrayList<>();
        for (int i = 1; i <= itemCount; i++) {
            RiPoLineItemDTO item = new RiPoLineItemDTO();
            item.setPoNumber("PO" + String.format("%03d", i));
            item.setReleaseNum((long) i);
            item.setPoLine((long) i);
            item.setPartNumber("PART" + String.format("%03d", i));
            item.setSupplier("SUPPLIER" + String.format("%03d", i));
            item.setBusinessUnit("BU" + i);
            items.add(item);
        }
        response.setPoLineItemList(items);
        return response;
    }

    private FindFormPoListResponseDTO createEmptyResponse() {
        FindFormPoListResponseDTO response = new FindFormPoListResponseDTO();
        response.setTotalCount(0L);
        response.setPoLineItemList(new ArrayList<>());
        return response;
    }

    private FindFormPoListResponseDTO createDetailedMockResponse() {
        FindFormPoListResponseDTO response = new FindFormPoListResponseDTO();
        response.setTotalCount(1L);
        
        RiPoLineItemDTO item = new RiPoLineItemDTO();
        item.setPoNumber("PO123");
        item.setReleaseNum(1L);
        item.setPoLine(1L);
        item.setPartNumber("PART123");
        item.setSupplier("SUPPLIER123");
        item.setRouteCode("ROUTE123");
        item.setBusinessUnit("BU1");
        item.setCommodity("COMM123");
        item.setPartGroup("GROUP123");
        item.setSiteCode("SITE123");
        item.setPartRevision("REV123");
        
        response.setPoLineItemList(Arrays.asList(item));
        return response;
    }
}