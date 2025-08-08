package com.tiptech.tipqaweb.controller;

import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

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

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AllCombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaweb.test.BaseControllerTest;

import jakarta.servlet.http.HttpSession;

/**
 * Unit tests for AttachmentController getCombinedAttachmentGrp endpoint
 * for the "Carry Over Attachments when Auto-Generating NC" feature (ticket 2195200).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("AttachmentController getCombinedAttachmentGrp Tests")
class AttachmentControllerCombineTest extends BaseControllerTest {

    @Mock
    private AttachmentsService attachmentsService;
    
    @Mock
    private UserInfo userInfo;
    
    @Mock
    private HttpSession httpSession;
    
    @InjectMocks
    private AttachmentController attachmentController;
    
    private ObjectMapper objectMapper;
    
    @BeforeEach
    void setUp() {
        this.mockMvc = MockMvcBuilders.standaloneSetup(attachmentController)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        this.objectMapper = new ObjectMapper();
        
        // Use lenient() for global stubs
        lenient().when(userInfo.getLoginId()).thenReturn(getTestLoginId());
        lenient().when(userInfo.getBusinessUnit()).thenReturn(getTestBusinessUnit());
    }

    @Nested
    @DisplayName("getCombinedAttachmentGrp Endpoint Tests")
    class GetCombinedAttachmentGrpEndpointTests {

        @Test
        @DisplayName("should return combined attachment groups when valid request provided")
        void shouldReturnCombinedAttachmentGroupsWhenValidRequest() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            CombineAttachmentResponseDTO serviceResponse = createSuccessfulCombineResponse();
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList").isArray())
                    .andExpect(jsonPath("$.combinedAttachmentGrpList.length()").value(2))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList[0]").value(3001))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList[1]").value(3002));
            
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }

        @Test
        @DisplayName("should return error response when service throws exception")
        void shouldReturnErrorResponseWhenServiceThrowsException() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            String errorMessage = "Database connection error";
            
            doThrow(new RuntimeException(errorMessage)).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
            
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isBadRequest());
            
            // Service should not be called for null request
            verify(attachmentsService, never()).getCombinedAttachmentGrp(any());
        }

        @Test
        @DisplayName("should handle empty attachment list request")
        void shouldHandleEmptyAttachmentListRequest() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
            request.setAllAttachListToCombine(new ArrayList<>());
            
            CombineAttachmentResponseDTO serviceResponse = new CombineAttachmentResponseDTO();
            serviceResponse.setCombinedAttachmentGrpList(new ArrayList<>());
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
            
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }

        @Test
        @DisplayName("should handle malformed JSON request")
        void shouldHandleMalformedJsonRequest() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{invalid json"))
                    .andExpect(status().isBadRequest());
            
            // Service should not be called for malformed request
            verify(attachmentsService, never()).getCombinedAttachmentGrp(any());
        }

        @Test
        @DisplayName("should handle request with null attachment list")
        void shouldHandleRequestWithNullAttachmentList() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
            request.setAllAttachListToCombine(null);
            
            CombineAttachmentResponseDTO serviceResponse = new CombineAttachmentResponseDTO();
            serviceResponse.setCombinedAttachmentGrpList(new ArrayList<>());
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
            
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }

        @Test
        @DisplayName("should use PUT method for getCombinedAttachmentGrp endpoint")
        void shouldUsePutMethodForGetCombinedAttachmentGrpEndpoint() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            CombineAttachmentResponseDTO serviceResponse = createSuccessfulCombineResponse();
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert - Verify that GET returns 405 Method Not Allowed
            mockMvc.perform(get("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isMethodNotAllowed());
            
            // Verify that POST returns 405 Method Not Allowed  
            mockMvc.perform(post("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isMethodNotAllowed());
            
            // Verify that PUT works correctly
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("should handle service exception with detailed error message")
        void shouldHandleServiceExceptionWithDetailedErrorMessage() throws Exception {
            // Arrange
            AllCombineAttachmentRequestDTO request = createValidCombineAttachmentRequest();
            String detailedErrorMessage = "Failed to copy attachment group from AM module: Attachment group 1001 not found in business unit BU001";
            
            when(attachmentsService.getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class)))
                .thenThrow(new RuntimeException(detailedErrorMessage));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk());
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("should support AM to CA attachment carry-over scenario")
        void shouldSupportAmToCaAttachmentCarryOverScenario() throws Exception {
            // Arrange - AM (Audit Management) to CA (Corrective Action) scenario
            AllCombineAttachmentRequestDTO request = createAmToCaCombineRequest();
            CombineAttachmentResponseDTO serviceResponse = new CombineAttachmentResponseDTO();
            serviceResponse.setCombinedAttachmentGrpList(Arrays.asList(5001L));
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList").isArray())
                    .andExpect(jsonPath("$.combinedAttachmentGrpList.length()").value(1))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList[0]").value(5001));
                    
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }

        @Test
        @DisplayName("should support IP/RI to NC attachment carry-over scenario")
        void shouldSupportIpRiToNcAttachmentCarryOverScenario() throws Exception {
            // Arrange - IP (In-Process) and RI (Receiving Inspection) to NC (Non-Conformance) scenario
            AllCombineAttachmentRequestDTO request = createIpRiToNcCombineRequest();
            CombineAttachmentResponseDTO serviceResponse = new CombineAttachmentResponseDTO();
            serviceResponse.setCombinedAttachmentGrpList(Arrays.asList(6001L, 6002L));
            
            doReturn(serviceResponse).when(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
            
            // Act & Assert
            mockMvc.perform(put("/getCombinedAttachmentGrp")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList").isArray())
                    .andExpect(jsonPath("$.combinedAttachmentGrpList.length()").value(2))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList[0]").value(6001))
                    .andExpect(jsonPath("$.combinedAttachmentGrpList[1]").value(6002));
                    
            verify(attachmentsService).getCombinedAttachmentGrp(any(AllCombineAttachmentRequestDTO.class));
        }
    }

    // Helper methods to create test data

    private AllCombineAttachmentRequestDTO createValidCombineAttachmentRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        // AM to CA combination
        combineList.add(createCombineRequest("CA", "BU001", 
            createAttachmentRequest("AM", 1001L, "BU001"),
            createAttachmentRequest("AM", 1002L, "BU001")));
        
        // IP to NC combination  
        combineList.add(createCombineRequest("NC", "BU002",
            createAttachmentRequest("IP", 1003L, "BU002")));
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private AllCombineAttachmentRequestDTO createAmToCaCombineRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        combineList.add(createCombineRequest("CA", "BU001",
            createAttachmentRequest("AM", 2001L, "BU001"),
            createAttachmentRequest("AM", 2002L, "BU001")));
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private AllCombineAttachmentRequestDTO createIpRiToNcCombineRequest() {
        AllCombineAttachmentRequestDTO request = new AllCombineAttachmentRequestDTO();
        List<CombineAttachmentRequestDTO> combineList = new ArrayList<>();
        
        // IP to NC
        combineList.add(createCombineRequest("NC", "BU001",
            createAttachmentRequest("IP", 3001L, "BU001")));
        
        // RI to NC
        combineList.add(createCombineRequest("NC", "BU001",
            createAttachmentRequest("RI", 3002L, "BU001")));
        
        request.setAllAttachListToCombine(combineList);
        return request;
    }

    private CombineAttachmentRequestDTO createCombineRequest(String destModuleType, String destBusinessUnit,
                                                           AttachmentRequestDTO... attachmentRequests) {
        CombineAttachmentRequestDTO combineRequest = new CombineAttachmentRequestDTO();
        combineRequest.setDestModuleType(destModuleType);
        combineRequest.setDestBusinessUnit(destBusinessUnit);
        
        List<AttachmentRequestDTO> attachList = new ArrayList<>();
        for (AttachmentRequestDTO attachmentRequest : attachmentRequests) {
            attachList.add(attachmentRequest);
        }
        combineRequest.setAttachListToCombine(attachList);
        
        return combineRequest;
    }

    private AttachmentRequestDTO createAttachmentRequest(String moduleType, long attachmentGrp, String businessUnit) {
        AttachmentRequestDTO request = new AttachmentRequestDTO();
        request.setModuleType(moduleType);
        request.setAttachmentGrp(attachmentGrp);
        request.setBusinessUnit(businessUnit);
        return request;
    }

    private CombineAttachmentResponseDTO createSuccessfulCombineResponse() {
        CombineAttachmentResponseDTO response = new CombineAttachmentResponseDTO();
        response.setCombinedAttachmentGrpList(Arrays.asList(3001L, 3002L));
        return response;
    }
}