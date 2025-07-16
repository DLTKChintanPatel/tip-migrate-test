package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.test.BaseControllerTest;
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
import org.springframework.test.util.ReflectionTestUtils;

import jakarta.servlet.http.HttpSession;
import java.util.*;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("DMDocumentController DM Where Used Tests")
class DMDocumentControllerTest extends BaseControllerTest {

    @Mock
    private DMDocumentService dmDocumentService;
    
    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private DMDocumentController dmDocumentController;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() throws Exception {
        // Manually inject the mocked HttpSession into the controller
        injectHttpSession();
        
        this.mockMvc = MockMvcBuilders.standaloneSetup(dmDocumentController).build();
        this.objectMapper = new ObjectMapper();
        
        // Setup mock HttpSession with menu access map - use lenient() for global setup
        Map<String, MenuItemDTO> menuAccessMap = createMockMenuAccessMap();
        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(menuAccessMap);
        
        // Setup lenient stubs for all service methods to prevent UnnecessaryStubbingException
        lenient().when(dmDocumentService.getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class)))
                .thenReturn(createDmWhereUsedResponse());
        lenient().when(dmDocumentService.updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class)))
                .thenReturn(createBaseSuccessResponse());
        lenient().when(dmDocumentService.applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class)))
                .thenReturn(createBaseSuccessResponse());
    }
    
    private void injectHttpSession() throws Exception {
        try {
            // Use Spring's ReflectionTestUtils to inject the mock HttpSession
            ReflectionTestUtils.setField(dmDocumentController, "httpSession", httpSession);
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject HttpSession into controller", e);
        }
    }

    @Nested
    @DisplayName("getDmWhereUsedList Endpoint Tests")
    class GetDmWhereUsedListTests {
        
        @Test
        @DisplayName("should return where used list for valid request")
        void shouldReturnWhereUsedListForValidRequest() throws Exception {
            // Arrange
            DmDocumentManagementRequestDTO request = createTestDmDocumentManagementRequest();
            DmWhereUsedResponseDTO expectedResponse = createDmWhereUsedResponse();
            
            when(dmDocumentService.getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class)))
                    .thenReturn(expectedResponse);
            
            // Act & Assert
            mockMvc.perform(put("/dm/getDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmWhereUsedList").isArray())
                    .andExpect(jsonPath("$.dmWhereUsedList[0].dmsn").value(12345))
                    .andExpect(jsonPath("$.dmWhereUsedList[0].moduleType").value("SN"))
                    .andExpect(jsonPath("$.dmWhereUsedList[0].businessUnit").value(getTestBusinessUnit()));
            
            verify(dmDocumentService).getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class));
        }
        
        @Test
        @DisplayName("should return unauthorized for insufficient access")
        void shouldReturnUnauthorizedForInsufficientAccess() throws Exception {
            // Arrange
            DmDocumentManagementRequestDTO request = createTestDmDocumentManagementRequest();
            
            // Setup mock HttpSession with no access
            Map<String, MenuItemDTO> emptyMenuAccessMap = new HashMap<>();
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(emptyMenuAccessMap);
            
            // Act & Assert
            mockMvc.perform(put("/dm/getDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Unauthorized Access"));
            
            verify(dmDocumentService, never()).getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/dm/getDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.dmWhereUsedList").isEmpty());
            
            verify(dmDocumentService, never()).getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle service exception gracefully")
        void shouldHandleServiceExceptionGracefully() throws Exception {
            // Arrange
            DmDocumentManagementRequestDTO request = createTestDmDocumentManagementRequest();
            
            when(dmDocumentService.getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class)))
                    .thenThrow(new RuntimeException("Service error"));
            
            // Act & Assert
            mockMvc.perform(put("/dm/getDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Service error"));
            
            verify(dmDocumentService).getDmWhereUsedList(any(DmDocumentManagementRequestDTO.class));
        }
    }

    @Nested
    @DisplayName("updateDmWhereUsedList Endpoint Tests")
    class UpdateDmWhereUsedListTests {
        
        @Test
        @DisplayName("should update where used list for valid request")
        void shouldUpdateWhereUsedListForValidRequest() throws Exception {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            BaseDTO expectedResponse = createBaseSuccessResponse();
            
            when(dmDocumentService.updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class)))
                    .thenReturn(expectedResponse);
            
            // Act & Assert
            mockMvc.perform(put("/dm/updateDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").doesNotExist());
            
            verify(dmDocumentService).updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/dm/updateDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").doesNotExist());
            
            verify(dmDocumentService, never()).updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle service exception gracefully")
        void shouldHandleServiceExceptionGracefully() throws Exception {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            
            when(dmDocumentService.updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class)))
                    .thenThrow(new RuntimeException("Update failed"));
            
            // Act & Assert
            mockMvc.perform(put("/dm/updateDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Update failed"));
            
            verify(dmDocumentService).updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle SQL exception gracefully")
        void shouldHandleSQLExceptionGracefully() throws Exception {
            // Arrange
            DmWhereUsedRequestDTO request = createTestDmWhereUsedRequest();
            
            when(dmDocumentService.updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class)))
                    .thenThrow(new RuntimeException("SQL error"));
            
            // Act & Assert
            mockMvc.perform(put("/dm/updateDmWhereUsedList")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("SQL error"));
            
            verify(dmDocumentService).updateDmWhereUsedList(any(DmWhereUsedRequestDTO.class));
        }
    }

    @Nested
    @DisplayName("applyDmWhereUsedChanges Endpoint Tests")
    class ApplyDmWhereUsedChangesTests {
        
        @Test
        @DisplayName("should apply changes for valid request")
        void shouldApplyChangesForValidRequest() throws Exception {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            BaseDTO expectedResponse = createBaseSuccessResponse();
            
            when(dmDocumentService.applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class)))
                    .thenReturn(expectedResponse);
            
            // Act & Assert
            mockMvc.perform(put("/dm/applyDmWhereUsedChanges")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").doesNotExist());
            
            verify(dmDocumentService).applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act & Assert
            mockMvc.perform(put("/dm/applyDmWhereUsedChanges")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("null"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").doesNotExist());
            
            verify(dmDocumentService, never()).applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle service exception gracefully")
        void shouldHandleServiceExceptionGracefully() throws Exception {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            
            when(dmDocumentService.applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class)))
                    .thenThrow(new RuntimeException("Apply changes failed"));
            
            // Act & Assert
            mockMvc.perform(put("/dm/applyDmWhereUsedChanges")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Apply changes failed"));
            
            verify(dmDocumentService).applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class));
        }
        
        @Test
        @DisplayName("should handle validation errors gracefully")
        void shouldHandleValidationErrorsGracefully() throws Exception {
            // Arrange
            DmWhereUsedChangeRequestDTO request = createTestDmWhereUsedChangeRequest();
            BaseDTO errorResponse = createBaseErrorResponse("Validation failed");
            
            when(dmDocumentService.applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class)))
                    .thenReturn(errorResponse);
            
            // Act & Assert
            mockMvc.perform(put("/dm/applyDmWhereUsedChanges")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.message").value("Validation failed"))
                    .andExpect(jsonPath("$.messageType").value("ERROR"));
            
            verify(dmDocumentService).applyDmWhereUsedChanges(any(DmWhereUsedChangeRequestDTO.class));
        }
    }

    // Helper methods for creating test data
    private DmDocumentManagementRequestDTO createTestDmDocumentManagementRequest() {
        DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setDmsn(12345L);
        return request;
    }
    
    private DmWhereUsedRequestDTO createTestDmWhereUsedRequest() {
        DmWhereUsedRequestDTO request = new DmWhereUsedRequestDTO();
        
        DmWhereUsedDTO dto = new DmWhereUsedDTO();
        dto.setDmsn(12345L);
        dto.setAttachmentGrp(1000L);
        dto.setModuleType("SN");
        dto.setBusinessUnit(getTestBusinessUnit());
        dto.setPlanNumber("PLAN_001");
        dto.setPlanRevision("A");
        dto.setOperationCode("OP_001");
        
        request.setDmWhereUsedDTOList(Arrays.asList(dto));
        return request;
    }
    
    private DmWhereUsedChangeRequestDTO createTestDmWhereUsedChangeRequest() {
        DmWhereUsedChangeRequestDTO request = new DmWhereUsedChangeRequestDTO();
        request.setBusinessUnit(getTestBusinessUnit());
        request.setModuleType("SN");
        request.setPrevSeqSuppNum("SEQ_001");
        // below fields are not exists in the DTO
//        request.setPlanNumber("PLAN_001");
//        request.setPlanRevision("B");
//        request.setOperationCode("OP_002");
        return request;
    }
    
    private DmWhereUsedResponseDTO createDmWhereUsedResponse() {
        DmWhereUsedResponseDTO response = new DmWhereUsedResponseDTO();
        
        DmWhereUsed dmWhereUsed = new DmWhereUsed();
        dmWhereUsed.setDmWhereUsedPk(1L);
        dmWhereUsed.setDmsn(12345L);
        dmWhereUsed.setAtSn(300L);
        dmWhereUsed.setAttachmentGrp(1000L);
        dmWhereUsed.setModuleType("SN");
        dmWhereUsed.setBusinessUnit(getTestBusinessUnit());
        dmWhereUsed.setDateRevised(new Date());
        dmWhereUsed.setRevisedBy(getTestLoginId());
        dmWhereUsed.setPlanNumber("PLAN_001");
        dmWhereUsed.setPlanRevision("A");
        dmWhereUsed.setOperationCode("OP_001");
        dmWhereUsed.setLinked("T");
        
        response.setDmWhereUsedList(Arrays.asList(dmWhereUsed));
        return response;
    }
    
    private BaseDTO createBaseSuccessResponse() {
        BaseDTO response = new BaseDTO();
        response.setMessage(null);
        response.setMessageType(null);
        return response;
    }
    
    private BaseDTO createBaseErrorResponse(String message) {
        BaseDTO response = new BaseDTO();
        response.setMessage(message);
        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        return response;
    }
    
    private Map<String, MenuItemDTO> createMockMenuAccessMap() {
        Map<String, MenuItemDTO> menuAccessMap = new HashMap<>();
        
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setMenuItem("DMtsWhereUsed659");
        menuItem.setAccessType("VIEW_ONLY_ACCESS");
        
        menuAccessMap.put("DMtsWhereUsed659", menuItem);
        
        return menuAccessMap;
    }
}