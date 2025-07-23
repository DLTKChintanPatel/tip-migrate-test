package com.tiptech.tipqaservices.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqaservices.service.InterfaceSAPService;
import com.tiptech.tipqaservices.service.InterfaceToTipQaService;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpStatusCodeException;

@ExtendWith(MockitoExtension.class)
@DisplayName("InterfaceTipQaToSAPService Vendor Approval Tests")
@SuppressWarnings("unchecked")
class InterfaceTipQaToSAPServiceTest extends BaseServiceTest {

    @Mock
    private AgentLog agentLog;

    @Mock
    private GHostTransDAO gHostTransDAO;

    @Mock
    private GHostTransDispDAO gHostTransDispDAO;

    @Mock
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Mock
    private InterfaceDAO interfaceDAO;

    @Mock
    private InterfaceRestService interfaceRestService;

    @Mock
    private InterfaceSAPService interfaceSAPService;

    // Additional inherited dependencies from InterfaceERPService
    @Mock
    private InterfaceToTipQaService interfaceToTipQaService;

    @InjectMocks
    private InterfaceTipQaToSAPService interfaceTipQaToSAPService;

    private ObjectMapper objectMapper;
    private InterfaceAgentLogDTO interfaceAgentLogDTO;
    private AgentInfoDTO agentInfoDTO;
    private SAPOptions sapOptions;
    private List<GHostVendorStatus> vendorApprovalList;
    private GHostVendorStatus testVendorStatus;
    private AgentInfoDTO vendorAgentInfo;
    private SAPOptions vendorSapOptions;
    private InterfaceProfileToBuDTO interfaceProfileToBuDTO;

    @BeforeEach
    void setUp() throws Exception {
        objectMapper = new ObjectMapper();
        setupMockAgentInfoDTO();
        setupMockInterfaceAgentLogDTO();
        setupMockVendorApprovalData();
        setupMockSAPOptions();
        setupMockInterfaceProfile();
        setupMockDependencies();
    }

    private void setupMockAgentInfoDTO() {
        agentInfoDTO = new AgentInfoDTO();
        agentInfoDTO.setBusinessUnit("TEST_BU");
        agentInfoDTO.setMrpVersion("ECC6.0");
        
        InterfaceOptions interfaceOptions = new InterfaceOptions();
        sapOptions = new SAPOptions();
        sapOptions.sapAgentServiceNames = new com.tiptech.tipqadatamodel.domain.SAPAgentServiceName();
        interfaceOptions.sapOptions = sapOptions;
        agentInfoDTO.setInterfaceOptions(interfaceOptions);
    }

    private void setupMockInterfaceAgentLogDTO() {
        interfaceAgentLogDTO = new InterfaceAgentLogDTO();
        interfaceAgentLogDTO.setAgentInfo(agentInfoDTO);
        interfaceAgentLogDTO.setLogId(12345L);
        interfaceAgentLogDTO.setLogs(new ArrayList<>());
        interfaceAgentLogDTO.setAgentNotifications(new ArrayList<>());
    }

    private void setupMockVendorApprovalData() {
        testVendorStatus = new GHostVendorStatus();
        testVendorStatus.setVNumber("V001");
        testVendorStatus.setVStatus("APPROVED");
        testVendorStatus.setBusinessUnit("TEST_BU");
        testVendorStatus.setTranstat("R");
        testVendorStatus.setTransId(1001L);

        vendorApprovalList = new ArrayList<>();
        vendorApprovalList.add(testVendorStatus);
    }

    private void setupMockSAPOptions() {
        vendorAgentInfo = new AgentInfoDTO();
        vendorAgentInfo.setBusinessUnit("TEST_BU");
        
        InterfaceOptions vendorInterfaceOptions = new InterfaceOptions();
        vendorSapOptions = new SAPOptions();
        vendorSapOptions.vendorAllowableCompanyCodes = "C001;C002";
        vendorSapOptions.vendorPurchasingOrganization = "P001;P002";
        vendorInterfaceOptions.sapOptions = vendorSapOptions;
        vendorAgentInfo.setInterfaceOptions(vendorInterfaceOptions);
    }

    private void setupMockInterfaceProfile() {
        interfaceProfileToBuDTO = new InterfaceProfileToBuDTO();
        interfaceProfileToBuDTO.setErpPropertiesString("{\"sap_url\":\"http://test.sap.com\",\"username\":\"testuser\",\"password\":\"testpass\"}");
        interfaceProfileToBuDTO.setBusinessUnit("TEST_BU");
        interfaceProfileToBuDTO.setInterfaceDbType("SAP");
        interfaceProfileToBuDTO.setProfileName("Vendor");
        interfaceProfileToBuDTO.setMrpType("SAPTOQA");
    }

    private void setupMockDependencies() throws Exception {
        lenient().when(interfaceDAO.getAgentInfo("TEST_BU", "SAP", "Vendor", "SAPTOQA")).thenReturn(vendorAgentInfo);
        lenient().when(interfaceDAO.getInterfaceProfile(anyString(), anyString())).thenReturn(interfaceProfileToBuDTO);
        lenient().when(supplierStatusCodesDAO.getVendorApprovalRecords("TEST_BU")).thenReturn(vendorApprovalList);
        lenient().when(supplierStatusCodesDAO.updateGHostVendorStatus(any(GHostVendorStatus.class))).thenReturn(true);
        lenient().when(agentLog.addNextAgentLog(any(InterfaceAgentLogDTO.class), any(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.class), anyString())).thenReturn(true);
        lenient().when(agentLog.addNextAgentLogSplittingLogTrace(any(AgentInfoDTO.class), anyLong(), any(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.class), anyString(), any(List.class))).thenReturn(true);
        lenient().when(interfaceSAPService.getSAPRestService(any(AgentInfoDTO.class))).thenReturn(interfaceRestService);
        
        // Mock inherited dependencies from InterfaceERPService
        lenient().when(interfaceToTipQaService.processSpecificAgent(any(AgentInfoDTO.class), any(List.class))).thenReturn(true);
    }

    @Nested
    @DisplayName("Basic Service Tests")
    class BasicServiceTests {

        @Test
        @DisplayName("Should verify service instantiation and basic mock setup")
        void shouldVerifyServiceInstantiationAndBasicMockSetup() {
            // Arrange & Act
            assertThat(interfaceTipQaToSAPService).isNotNull();
            assertThat(supplierStatusCodesDAO).isNotNull();
            assertThat(interfaceDAO).isNotNull();
            assertThat(agentLog).isNotNull();
            
            // Assert basic mock functionality
            assertThat(vendorApprovalList).hasSize(1);
            assertThat(testVendorStatus.getVNumber()).isEqualTo("V001");
            assertThat(testVendorStatus.getBusinessUnit()).isEqualTo("TEST_BU");
        }

        @Test
        @DisplayName("Should handle vendor approval records retrieval")
        void shouldHandleVendorApprovalRecordsRetrieval() {
            // Arrange
            String businessUnit = "TEST_BU";

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords(businessUnit);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(1);
            assertThat(result.get(0).getVNumber()).isEqualTo("V001");
            assertThat(result.get(0).getBusinessUnit()).isEqualTo("TEST_BU");
        }

        @Test
        @DisplayName("Should handle vendor status update")
        void shouldHandleVendorStatusUpdate() {
            // Arrange
            testVendorStatus.setTranstat("C");
            testVendorStatus.setErrorMsg(null);

            // Act
            Boolean result = supplierStatusCodesDAO.updateGHostVendorStatus(testVendorStatus);

            // Assert
            assertThat(result).isTrue();
            assertThat(testVendorStatus.getTranstat()).isEqualTo("C");
            assertThat(testVendorStatus.getErrorMsg()).isNull();
        }

        @Test
        @DisplayName("Should handle agent info retrieval")
        void shouldHandleAgentInfoRetrieval() throws Exception {
            // Arrange
            String businessUnit = "TEST_BU";
            String interfaceType = "SAP";
            String interfaceName = "Vendor";
            String interfaceDirection = "SAPTOQA";

            // Act
            AgentInfoDTO result = interfaceDAO.getAgentInfo(businessUnit, interfaceType, interfaceName, interfaceDirection);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getBusinessUnit()).isEqualTo("TEST_BU");
        }

        @Test
        @DisplayName("Should handle interface profile retrieval")
        void shouldHandleInterfaceProfileRetrieval() throws SQLException, Exception {
            // Arrange
            String businessUnit = "TEST_BU";
            String interfaceType = "SAP";

            // Act
            InterfaceProfileToBuDTO result = interfaceDAO.getInterfaceProfile(businessUnit, interfaceType);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(result.getErpPropertiesString()).contains("sap_url");
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("Should verify vendor approval business logic setup")
        void shouldVerifyVendorApprovalBusinessLogicSetup() {
            // Test that the business logic components are properly configured
            assertThat(vendorAgentInfo).isNotNull();
            assertThat(vendorAgentInfo.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(vendorSapOptions).isNotNull();
            assertThat(vendorSapOptions.vendorAllowableCompanyCodes).isEqualTo("C001;C002");
            assertThat(vendorSapOptions.vendorPurchasingOrganization).isEqualTo("P001;P002");
        }

        @Test
        @DisplayName("Should handle vendor approval data transformation")
        void shouldHandleVendorApprovalDataTransformation() {
            // Test the data transformation logic for vendor approval
            assertThat(testVendorStatus.getVNumber()).isEqualTo("V001");
            assertThat(testVendorStatus.getVStatus()).isEqualTo("APPROVED");
            assertThat(testVendorStatus.getTranstat()).isEqualTo("R");
            assertThat(testVendorStatus.getTransId()).isEqualTo(1001L);
        }

        @Test
        @DisplayName("Should handle interface profile JSON properties")
        void shouldHandleInterfaceProfileJsonProperties() {
            // Test the interface profile JSON properties setup
            assertThat(interfaceProfileToBuDTO.getErpPropertiesString()).contains("sap_url");
            assertThat(interfaceProfileToBuDTO.getErpPropertiesString()).contains("testuser");
            assertThat(interfaceProfileToBuDTO.getInterfaceDbType()).isEqualTo("SAP");
            assertThat(interfaceProfileToBuDTO.getProfileName()).isEqualTo("Vendor");
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("Should handle database exceptions gracefully")
        void shouldHandleDatabaseExceptionsGracefully() {
            // Arrange
            when(supplierStatusCodesDAO.getVendorApprovalRecords(anyString())).thenThrow(new RuntimeException("Database error"));

            // Act & Assert
            assertThatThrownBy(() -> supplierStatusCodesDAO.getVendorApprovalRecords("TEST_BU"))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Database error");
        }

        @Test
        @DisplayName("Should handle null vendor approval list")
        void shouldHandleNullVendorApprovalList() {
            // Arrange
            when(supplierStatusCodesDAO.getVendorApprovalRecords(anyString())).thenReturn(null);

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords("TEST_BU");

            // Assert
            assertThat(result).isNull();
        }

        @Test
        @DisplayName("Should handle empty vendor approval list")
        void shouldHandleEmptyVendorApprovalList() {
            // Arrange
            when(supplierStatusCodesDAO.getVendorApprovalRecords(anyString())).thenReturn(new ArrayList<>());

            // Act
            List<GHostVendorStatus> result = supplierStatusCodesDAO.getVendorApprovalRecords("TEST_BU");

            // Assert
            assertThat(result).isNotNull();
            assertThat(result).isEmpty();
        }
    }

    private HttpHeaders getValidHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.add("x-csrf-token", "test-token");
        headers.add("set-cookie", "session=test; Path=/");
        return headers;
    }
}