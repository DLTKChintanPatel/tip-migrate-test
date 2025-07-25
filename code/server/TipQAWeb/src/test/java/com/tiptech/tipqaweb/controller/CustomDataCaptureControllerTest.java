package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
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

import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.mockito.Mockito.lenient;

@ExtendWith(MockitoExtension.class)
@DisplayName("CustomDataCaptureController Tests")
class CustomDataCaptureControllerTest extends BaseControllerTest {

    @Mock
    private CustomDataCaptureService customDataCaptureService;
    
    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private CustomDataCaptureController customDataCaptureController;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        mockMvc = MockMvcBuilders.standaloneSetup(customDataCaptureController).build();
        
        // Setup default session attributes
        Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType("EDIT"); // Use appropriate access type instead of boolean methods
        menuItem.setMenuItem("MDfrmDataSegments953");
        menuAccessMap.put("MDfrmDataSegments953", menuItem);
        
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
    }

    @Nested
    @DisplayName("findElementsPagination Tests")
    class FindElementsPaginationTests {

        @Test
        @DisplayName("should return paginated custom elements successfully")
        void shouldReturnPaginatedCustomElementsSuccessfully() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            FindCustomElementsResponseDTO response = createValidFindResponse();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100))
                    .andExpect(jsonPath("$.customElements").isArray())
                    .andExpect(jsonPath("$.customElements[0].elementId").value(1L))
                    .andExpect(jsonPath("$.customElements[0].label").value("Test Element"))
                    .andExpect(jsonPath("$.customElements[0].elementType").value("TEXT"));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should return empty response when no elements found")
        void shouldReturnEmptyResponseWhenNoElementsFound() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
            response.setTotalCount(0L);
            response.setCustomElements(new ArrayList<>());
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(0))
                    .andExpect(jsonPath("$.customElements").isArray())
                    .andExpect(jsonPath("$.customElements").isEmpty());

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle pagination parameters correctly")
        void shouldHandlePaginationParametersCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "10");
            loadOptions.put("take", "20");
            loadOptions.put("sort", "label:asc");
            loadOptions.put("filter", "elementType:TEXT");
            request.setLoadOptions(loadOptions);
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            response.setTotalCount(100L);
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle all applies to filters correctly")
        void shouldHandleAllAppliesToFiltersCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setAppliesToOperation("T");
            request.setAppliesToNC("T");
            request.setAppliesToRI("T");
            request.setAppliesToIP("T");
            request.setAppliesToCH("T");
            request.setAppliesToCA("T");
            request.setAppliesToAM("T");
            request.setAppliesToDM("T");
            request.setAppliesToGT("T");
            request.setAppliesToSR("T");
            request.setAppliesToAPQ("T");
            request.setAppliesToRSK("T");
            request.setAppliesToFME("T");
            request.setAppliesToCM("T");
            request.setAppliesToSN("T");
            request.setAppliesToFleetManagement("T");
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle export data flag correctly")
        void shouldHandleExportDataFlagCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setExportingData(true);
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            response.setTotalCount(1000L); // Large dataset for export
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(1000));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("null"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").exists());

            verify(customDataCaptureService, never()).findCutomElementsPagination(any());
        }

        @Test
        @DisplayName("should handle invalid request gracefully")
        void shouldHandleInvalidRequestGracefully() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = new FindCustomElementsRequestDTO();
            // Leave required fields null to make validation fail
            
            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").exists());

            verify(customDataCaptureService, never()).findCutomElementsPagination(any());
        }

        @Test
        @DisplayName("should handle service exception gracefully")
        void shouldHandleServiceExceptionGracefully() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenThrow(new RuntimeException("Database connection failed"));

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Database connection failed"));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle business unit filtering correctly")
        void shouldHandleBusinessUnitFilteringCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setBusinessUnit("BU001");
            request.setQueryLbu(true);
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle machine capability filtering correctly")
        void shouldHandleMachineCapabilityFilteringCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setMachineCapable("MACHINE001");
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }

        @Test
        @DisplayName("should handle data segment query flag correctly")
        void shouldHandleDataSegmentQueryFlagCorrectly() throws Exception {
            // Arrange
            FindCustomElementsRequestDTO request = createValidFindRequest();
            request.setFromDataSegmentQuery(true);
            
            FindCustomElementsResponseDTO response = createValidFindResponse();
            
            when(customDataCaptureService.findCutomElementsPagination(any(FindCustomElementsRequestDTO.class)))
                    .thenReturn(response);

            // Act & Assert
            mockMvc.perform(put("/dataCapture/findElementsPagination")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.totalCount").value(100));

            verify(customDataCaptureService, times(1)).findCutomElementsPagination(any(FindCustomElementsRequestDTO.class));
        }
    }

    private FindCustomElementsRequestDTO createValidFindRequest() {
        FindCustomElementsRequestDTO request = new FindCustomElementsRequestDTO();
        request.setLabel("Test");
        request.setElementType("TEXT");
        request.setBusinessUnit("BU001");
        request.setAppliesToOperation("T");
        request.setDataCaptureLevel("LEVEL1");
        request.setFromDataSegmentQuery(true);
        request.setQueryLbu(false);
        
        Map<String, String> loadOptions = new HashMap<>();
        loadOptions.put("skip", "0");
        loadOptions.put("take", "10");
        request.setLoadOptions(loadOptions);
        
        return request;
    }

    private FindCustomElementsResponseDTO createValidFindResponse() {
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
        response.setTotalCount(100L);
        
        List<CustomElementDTO> elements = new ArrayList<>();
        CustomElementDTO element = new CustomElementDTO();
        element.setElementId(1L);
        element.setLabel("Test Element");
        element.setElementType("TEXT");
        element.setBusinessUnit("BU001");
        element.setAppliesToOperation("T");
        element.setDataCaptureLevel("LEVEL1");
        element.setAttributes("{\"test\":\"value\"}");
        elements.add(element);
        
        response.setCustomElements(elements);
        return response;
    }
}