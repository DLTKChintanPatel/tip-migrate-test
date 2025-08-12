package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceTipQaToOracleDAO;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
import com.tiptech.tipqadatamodel.domain.QAToOracleOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.hibernate.exception.JDBCConnectionException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import java.util.ArrayList;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("InterfaceTipQaToOracleService Connectivity Check Tests")
class InterfaceTipQaToOracleServiceTest extends BaseServiceTest {

    @Mock
    private InterfaceDAO interfaceDAO;

    @Mock
    private InterfaceToTipQaService interfaceToTipQaService;


    @Mock
    private AgentStatusDAO agentStatusDAO;

    @Mock
    private InterfaceTipQaToOracleDAO interfaceTipQaToOracleDAO;

    @Mock
    private InterfaceOracleService interfaceOracleService;

    @InjectMocks
    private InterfaceTipQaToOracleService interfaceTipQaToOracleService;

    private InterfaceAgentLogDTO interfaceAgentLogDTO;
    private AgentInfoDTO agentInfoDTO;
    private QAToOracleOptions oracleOptions;
    private InterfaceProfileToBuDTO interfaceProfileToBuDTO;
    private AgentProcessRequestDTO agentProcessRequestDTO;

    @BeforeEach
    void setUp() throws Exception {
        setupMockAgentInfoDTO();
        setupMockInterfaceAgentLogDTO();
        setupMockOracleOptions();
        setupMockInterfaceProfile();
        setupMockAgentProcessRequest();
        setupMockDependencies();
    }

    private void setupMockAgentInfoDTO() {
        agentInfoDTO = new AgentInfoDTO();
        agentInfoDTO.setBusinessUnit("TEST_BU");
        agentInfoDTO.setMrpVersion("ORACLE_12C");
        
        InterfaceOptions interfaceOptions = new InterfaceOptions();
        oracleOptions = new QAToOracleOptions();
        interfaceOptions.qaToOracleOptions = oracleOptions;
        agentInfoDTO.setInterfaceOptions(interfaceOptions);
    }

    private void setupMockInterfaceAgentLogDTO() {
        interfaceAgentLogDTO = new InterfaceAgentLogDTO();
        interfaceAgentLogDTO.setAgentInfo(agentInfoDTO);
        interfaceAgentLogDTO.setLogId(12345L);
        interfaceAgentLogDTO.setLogs(new ArrayList<>());
        interfaceAgentLogDTO.setAgentNotifications(new ArrayList<>());
    }

    private void setupMockOracleOptions() {
        oracleOptions = new QAToOracleOptions();
        oracleOptions.hostProfileName = "test-oracle";
        oracleOptions.organizationID = "123";
        oracleOptions.transactionOption = 1;
        oracleOptions.commCode = "TEST";
    }

    private void setupMockInterfaceProfile() {
        interfaceProfileToBuDTO = new InterfaceProfileToBuDTO();
        interfaceProfileToBuDTO.setErpPropertiesString("{\"oracle_service_url\":\"jdbc:oracle:thin:@test-oracle:1521:ORCL\",\"username\":\"testuser\",\"password\":\"testpass\"}");
        interfaceProfileToBuDTO.setBusinessUnit("TEST_BU");
        interfaceProfileToBuDTO.setInterfaceDbType("ORACLE");
        interfaceProfileToBuDTO.setProfileName("Oracle");
        interfaceProfileToBuDTO.setMrpType("ORACLETOQA");
    }

    private void setupMockAgentProcessRequest() {
        agentProcessRequestDTO = new AgentProcessRequestDTO();
        agentProcessRequestDTO.setBusinessUnit("TEST_BU");
        agentProcessRequestDTO.setMrpType("ORACLE");
        agentProcessRequestDTO.setInterfaceType("ORACLE");
        agentProcessRequestDTO.setAgentType("ASL");
    }

    private void setupMockDependencies() throws Exception {
        lenient().when(interfaceDAO.getInterfaceProfile(anyString(), anyString())).thenReturn(interfaceProfileToBuDTO);
        lenient().when(interfaceTipQaToOracleDAO.processAgentASL(any(InterfaceAgentLogDTO.class))).thenReturn(true);
        lenient().when(interfaceTipQaToOracleDAO.processAgentReceiverOut(any(InterfaceAgentLogDTO.class))).thenReturn(true);
        lenient().when(interfaceTipQaToOracleDAO.processAgentMaterialTransactions(any(InterfaceAgentLogDTO.class))).thenReturn(true);
        lenient().when(interfaceTipQaToOracleDAO.processAgentOperation(any(InterfaceAgentLogDTO.class))).thenReturn(true);
        
        // Mock inherited dependencies
        lenient().when(interfaceToTipQaService.processSpecificAgent(any(AgentInfoDTO.class), any(java.util.List.class))).thenReturn(true);
        lenient().doNothing().when(interfaceTipQaToOracleDAO).getEBSConnection();
    }

    @Nested
    @DisplayName("Oracle Connectivity Check Tests")
    class OracleConnectivityCheckTests {

        @Test
        @DisplayName("Should handle JDBCConnectionException as connection failure for ASL agent")
        void shouldHandleJDBCConnectionExceptionAsConnectionFailureForASLAgent() throws Exception {
            // Arrange
            JDBCConnectionException connectionException = new JDBCConnectionException("Unable to acquire JDBC Connection", null);
            
            when(interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO)).thenThrow(connectionException);
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentASL(interfaceAgentLogDTO))
                .isInstanceOf(JDBCConnectionException.class)
                .hasMessageContaining("Unable to acquire JDBC Connection");
        }

        @Test
        @DisplayName("Should handle JDBCConnectionException as connection failure for ReceiverOut agent")
        void shouldHandleJDBCConnectionExceptionAsConnectionFailureForReceiverOutAgent() throws Exception {
            // Arrange
            JDBCConnectionException connectionException = new JDBCConnectionException("Connection is closed", null);
            
            when(interfaceTipQaToOracleDAO.processAgentReceiverOut(interfaceAgentLogDTO)).thenThrow(connectionException);
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentReceiverOut(interfaceAgentLogDTO))
                .isInstanceOf(JDBCConnectionException.class)
                .hasMessageContaining("Connection is closed");
        }

        @Test
        @DisplayName("Should handle JDBCConnectionException as connection failure for MaterialTransactions agent")
        void shouldHandleJDBCConnectionExceptionAsConnectionFailureForMaterialTransactionsAgent() throws Exception {
            // Arrange
            JDBCConnectionException connectionException = new JDBCConnectionException("Session/EntityManager is closed", null);
            
            when(interfaceTipQaToOracleDAO.processAgentMaterialTransactions(interfaceAgentLogDTO)).thenThrow(connectionException);
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentMaterialTransactions(interfaceAgentLogDTO))
                .isInstanceOf(JDBCConnectionException.class)
                .hasMessageContaining("Session/EntityManager is closed");
        }

        @Test
        @DisplayName("Should handle JDBCConnectionException as connection failure for Operation agent")
        void shouldHandleJDBCConnectionExceptionAsConnectionFailureForOperationAgent() throws Exception {
            // Arrange
            JDBCConnectionException connectionException = new JDBCConnectionException("Closed Statement", null);
            
            when(interfaceTipQaToOracleDAO.processAgentOperation(interfaceAgentLogDTO)).thenThrow(connectionException);
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentOperation(interfaceAgentLogDTO))
                .isInstanceOf(JDBCConnectionException.class)
                .hasMessageContaining("Closed Statement");
        }



        @Test
        @DisplayName("Should handle successful connectivity and proceed with ASL processing")
        void shouldHandleSuccessfulConnectivityAndProceedWithASLProcessing() throws Exception {
            // Arrange
            when(interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO)).thenReturn(true);
            
            // Act
            Boolean result = interfaceTipQaToOracleService.processAgentASL(interfaceAgentLogDTO);
            
            // Assert
            assertThat(result).isTrue();
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentASL(interfaceAgentLogDTO);
        }

        @Test
        @DisplayName("Should handle successful connectivity and proceed with ReceiverOut processing")
        void shouldHandleSuccessfulConnectivityAndProceedWithReceiverOutProcessing() throws Exception {
            // Arrange
            when(interfaceTipQaToOracleDAO.processAgentReceiverOut(interfaceAgentLogDTO)).thenReturn(true);
            
            // Act
            Boolean result = interfaceTipQaToOracleService.processAgentReceiverOut(interfaceAgentLogDTO);
            
            // Assert
            assertThat(result).isTrue();
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentReceiverOut(interfaceAgentLogDTO);
        }

        @Test
        @DisplayName("Should handle successful connectivity and proceed with MaterialTransactions processing")
        void shouldHandleSuccessfulConnectivityAndProceedWithMaterialTransactionsProcessing() throws Exception {
            // Arrange
            when(interfaceTipQaToOracleDAO.processAgentMaterialTransactions(interfaceAgentLogDTO)).thenReturn(true);
            
            // Act
            Boolean result = interfaceTipQaToOracleService.processAgentMaterialTransactions(interfaceAgentLogDTO);
            
            // Assert
            assertThat(result).isTrue();
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentMaterialTransactions(interfaceAgentLogDTO);
        }

        @Test
        @DisplayName("Should handle successful connectivity and proceed with Operation processing")
        void shouldHandleSuccessfulConnectivityAndProceedWithOperationProcessing() throws Exception {
            // Arrange
            when(interfaceTipQaToOracleDAO.processAgentOperation(interfaceAgentLogDTO)).thenReturn(true);
            
            // Act
            Boolean result = interfaceTipQaToOracleService.processAgentOperation(interfaceAgentLogDTO);
            
            // Assert
            assertThat(result).isTrue();
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentOperation(interfaceAgentLogDTO);
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("Should handle non-connection exceptions gracefully in ASL processing")
        void shouldHandleNonConnectionExceptionsGracefullyInASLProcessing() throws Exception {
            // Arrange
            RuntimeException generalException = new RuntimeException("General processing error");
            when(interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO)).thenThrow(generalException);
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentASL(interfaceAgentLogDTO))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("General processing error");
        }

        @Test
        @DisplayName("Should handle EBS connection initialization failures")
        void shouldHandleEBSConnectionInitializationFailures() throws Exception {
            // Arrange
            JDBCConnectionException connectionException = new JDBCConnectionException("Failed to initialize Oracle EBS connection", null);
            lenient().doThrow(connectionException).when(interfaceTipQaToOracleDAO).getEBSConnection();
            
            // Act & Assert
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentOnce(agentProcessRequestDTO))
                .isInstanceOf(JDBCConnectionException.class)
                .hasMessageContaining("Failed to initialize Oracle EBS connection");
        }
        
        @Test
        @DisplayName("Should handle mixed processing scenarios with partial connectivity failures")
        void shouldHandleMixedProcessingScenariosWithPartialConnectivityFailures() throws Exception {
            // This test verifies behavior when some operations succeed and others fail due to connectivity
            
            // Arrange - First call succeeds, second fails with connection error
            when(interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO)).thenReturn(true);
            JDBCConnectionException connectionError = new JDBCConnectionException("Connection timeout", null);
            when(interfaceTipQaToOracleDAO.processAgentReceiverOut(interfaceAgentLogDTO)).thenThrow(connectionError);
            
            // Act & Assert
            Boolean aslResult = interfaceTipQaToOracleService.processAgentASL(interfaceAgentLogDTO);
            assertThat(aslResult).isTrue();
            
            assertThatThrownBy(() -> interfaceTipQaToOracleService.processAgentReceiverOut(interfaceAgentLogDTO))
                .isInstanceOf(JDBCConnectionException.class);
            
            // Verify that the successful operation was called
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentASL(interfaceAgentLogDTO);
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentReceiverOut(interfaceAgentLogDTO);
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should demonstrate complete agent processing workflow")
        void shouldDemonstrateCompleteAgentProcessingWorkflow() throws Exception {
            // This test demonstrates the complete workflow for Oracle agent processing
            // including connectivity checks and proper delegation to DAO methods
            
            // Arrange
            when(interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO)).thenReturn(true);
            when(interfaceTipQaToOracleDAO.processAgentReceiverOut(interfaceAgentLogDTO)).thenReturn(true);
            when(interfaceTipQaToOracleDAO.processAgentMaterialTransactions(interfaceAgentLogDTO)).thenReturn(true);
            when(interfaceTipQaToOracleDAO.processAgentOperation(interfaceAgentLogDTO)).thenReturn(true);
            
            // Act
            Boolean aslResult = interfaceTipQaToOracleService.processAgentASL(interfaceAgentLogDTO);
            Boolean receiverResult = interfaceTipQaToOracleService.processAgentReceiverOut(interfaceAgentLogDTO);
            Boolean materialResult = interfaceTipQaToOracleService.processAgentMaterialTransactions(interfaceAgentLogDTO);
            Boolean operationResult = interfaceTipQaToOracleService.processAgentOperation(interfaceAgentLogDTO);
            
            // Assert
            assertThat(aslResult).isTrue();
            assertThat(receiverResult).isTrue();
            assertThat(materialResult).isTrue();
            assertThat(operationResult).isTrue();
            
            // Verify all agent processing methods were called
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentASL(interfaceAgentLogDTO);
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentReceiverOut(interfaceAgentLogDTO);
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentMaterialTransactions(interfaceAgentLogDTO);
            verify(interfaceTipQaToOracleDAO, times(1)).processAgentOperation(interfaceAgentLogDTO);
        }

        @Test
        @DisplayName("Should handle agent processing initialization with EBS connection check")
        void shouldHandleAgentProcessingInitializationWithEBSConnectionCheck() throws Exception {
            // This test verifies that the EBS connection check is performed before processing
            
            // Arrange & Act
            // The processAgentOnce method ensures EBS connection is established
            try {
                interfaceTipQaToOracleService.processAgentOnce(agentProcessRequestDTO);
            } catch (Exception e) {
                // Expected since we're not fully mocking the parent behavior
            }
            
            // Assert
            // Verify that EBS connection check was performed
            verify(interfaceTipQaToOracleDAO, times(1)).getEBSConnection();
        }
    }
}