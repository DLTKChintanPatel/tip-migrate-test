package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.AuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import com.tiptech.tipqaservices.service.AuditTrailService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.http.MediaType;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@DisplayName("AuditTrailController Tests")
class AuditTrailControllerTest extends BaseControllerTest {

    @Mock
    private AuditTrailService auditTrailService;

    @InjectMocks
    private AuditTrailController auditTrailController;

    private ObjectMapper objectMapper;
    private AuditTrailRequestDTO validRequest;
    private AuditTrailResponseDTO mockResponse;

    @BeforeEach
    void setUp() throws Exception {
        this.mockMvc = MockMvcBuilders.standaloneSetup(auditTrailController)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        this.objectMapper = new ObjectMapper();
        
        // Setup valid request
        validRequest = new AuditTrailRequestDTO();
        validRequest.setModuleParam("123456");
        validRequest.setModuleName("G");
        validRequest.setBusinessUnit(getTestBusinessUnit());
        
        // Setup mock response
        mockResponse = new AuditTrailResponseDTO();
        mockResponse.setMessage("Success");
        
        // Setup lenient mocks for global behavior
        lenient().when(auditTrailService.getAuditTrailRecords(anyString(), anyString(), anyString()))
                .thenReturn(mockResponse);
    }

    @Nested
    @DisplayName("GET /getAuditTrail")
    class GetAuditTrail {

        @Test
        @DisplayName("should return audit trail records when valid request is provided")
        void shouldReturnAuditTrailRecordsWhenValidRequest() throws Exception {
            // Given
            when(auditTrailService.getAuditTrailRecords(eq("123456"), eq("G"), eq(getTestBusinessUnit())))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords("123456", "G", getTestBusinessUnit());
        }

        @Test
        @DisplayName("should return audit trail records for Work Order module")
        void shouldReturnAuditTrailRecordsForWorkOrderModule() throws Exception {
            // Given
            validRequest.setModuleName("G");
            validRequest.setModuleParam("WO123456");
            
            when(auditTrailService.getAuditTrailRecords(eq("WO123456"), eq("G"), eq(getTestBusinessUnit())))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords("WO123456", "G", getTestBusinessUnit());
        }

        @Test
        @DisplayName("should return audit trail records for Operation Steps module")
        void shouldReturnAuditTrailRecordsForOperationStepsModule() throws Exception {
            // Given
            validRequest.setModuleName("WO_OP");
            validRequest.setModuleParam("{\"workOrder\":\"WO123456\",\"businessUnit\":\"TEST_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"}]}");
            
            when(auditTrailService.getAuditTrailRecords(anyString(), eq("WO_OP"), eq(getTestBusinessUnit())))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(anyString(), eq("WO_OP"), eq(getTestBusinessUnit()));
        }

        @Test
        @DisplayName("should handle service exception and return error response")
        void shouldHandleServiceExceptionAndReturnErrorResponse() throws Exception {
            // Given
            String errorMessage = "Database connection failed";
            when(auditTrailService.getAuditTrailRecords(anyString(), anyString(), anyString()))
                    .thenThrow(new RuntimeException(errorMessage));

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(anyString(), anyString(), anyString());
        }

        @Test
        @DisplayName("should handle null module parameter")
        void shouldHandleNullModuleParameter() throws Exception {
            // Given
            validRequest.setModuleParam(null);
            
            when(auditTrailService.getAuditTrailRecords(eq(null), anyString(), anyString()))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(eq(null), anyString(), anyString());
        }

        @Test
        @DisplayName("should handle empty module name")
        void shouldHandleEmptyModuleName() throws Exception {
            // Given
            validRequest.setModuleName("");
            
            when(auditTrailService.getAuditTrailRecords(anyString(), eq(""), anyString()))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(anyString(), eq(""), anyString());
        }

        @Test
        @DisplayName("should handle null business unit")
        void shouldHandleNullBusinessUnit() throws Exception {
            // Given
            validRequest.setBusinessUnit(null);
            
            when(auditTrailService.getAuditTrailRecords(anyString(), anyString(), eq(null)))
                    .thenReturn(mockResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(validRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(anyString(), anyString(), eq(null));
        }

        @Test
        @DisplayName("should handle malformed JSON request")
        void shouldHandleMalformedJsonRequest() throws Exception {
            // Given
            String malformedJson = "{\"moduleParam\":\"123456\",\"moduleName\":\"G\",\"businessUnit\":\"TEST_BU\"";

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(malformedJson))
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("should handle empty request body")
        void shouldHandleEmptyRequestBody() throws Exception {
            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{}"))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(eq(null), eq(null), eq(null));
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should process complete audit trail workflow for Work Order")
        void shouldProcessCompleteAuditTrailWorkflowForWorkOrder() throws Exception {
            // Given
            AuditTrailRequestDTO workOrderRequest = new AuditTrailRequestDTO();
            workOrderRequest.setModuleParam("WO789012");
            workOrderRequest.setModuleName("G");
            workOrderRequest.setBusinessUnit("PROD_BU");

            AuditTrailResponseDTO workOrderResponse = new AuditTrailResponseDTO();
            workOrderResponse.setMessage("Work Order Audit Trail Retrieved");

            when(auditTrailService.getAuditTrailRecords(eq("WO789012"), eq("G"), eq("PROD_BU")))
                    .thenReturn(workOrderResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(workOrderRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords("WO789012", "G", "PROD_BU");
        }

        @Test
        @DisplayName("should process complete audit trail workflow for Operation Steps")
        void shouldProcessCompleteAuditTrailWorkflowForOperationSteps() throws Exception {
            // Given
            AuditTrailRequestDTO opStepsRequest = new AuditTrailRequestDTO();
            opStepsRequest.setModuleParam("{\"workOrder\":\"WO789012\",\"businessUnit\":\"PROD_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"},{\"stepOrder\":\"2\",\"stepOrderSub\":\"1\"}]}");
            opStepsRequest.setModuleName("WO_OP");
            opStepsRequest.setBusinessUnit("PROD_BU");

            AuditTrailResponseDTO opStepsResponse = new AuditTrailResponseDTO();
            opStepsResponse.setMessage("Operation Steps Audit Trail Retrieved");

            when(auditTrailService.getAuditTrailRecords(anyString(), eq("WO_OP"), eq("PROD_BU")))
                    .thenReturn(opStepsResponse);

            // When & Then
            mockMvc.perform(put("/getAuditTrail")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(opStepsRequest)))
                    .andExpect(status().isOk());

            verify(auditTrailService, times(1))
                    .getAuditTrailRecords(anyString(), eq("WO_OP"), eq("PROD_BU"));
        }
    }
}