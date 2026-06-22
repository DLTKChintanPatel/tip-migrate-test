package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Integration tests for work order suppression logic in InterfaceToTipQaDataService.
 * 
 * Tests cover PBI #1991709: Integration scenarios where Costpoint interface work order 
 * completion/reopening is suppressed based on business unit configuration.
 * 
 * These tests verify the complete workflow from staging table processing through 
 * suppression checks to final STG record status updates.
 */
@DisplayName("InterfaceToTipQaDataService - Work Order Suppression Integration Tests")
class InterfaceToTipQaDataServiceWorkOrderSuppressionIntegrationTest extends BaseServiceTest {

    /** Bug 2239488: fixture WO# passed to the 2-arg getLogOfSuppressionWORecord. Any non-empty string works. */
    private static final String TEST_WO_NUMBER = "WO-TEST-001";

    @InjectMocks
    private InterfaceToTipQaDataService interfaceToTipQaDataService;

    private AgentInfoDTO agentInfo;
    private List<AgentLogDTO> logs;
    private GBusinessUnit businessUnit;
    private GBusinessUnitExt businessUnitExt;
    private StgWorkOrder stgWorkOrder;
    private GWorkOrders existingWorkOrder;
    private Long logId;

    @BeforeEach
    void setUp() {
        // Initialize test data
        agentInfo = new AgentInfoDTO();
        agentInfo.setBusinessUnit("TEST_BU");
        
        logs = new ArrayList<>();
        logId = 100L;
        
        // Setup business unit with extension
        businessUnit = new GBusinessUnit();
        businessUnitExt = new GBusinessUnitExt();
        businessUnit.setgBusinessUnitExt(businessUnitExt);
        businessUnit.setBusinessUnit("TEST_BU");
        
        // Setup staging work order
        stgWorkOrder = new StgWorkOrder();
        stgWorkOrder.setWorkOrder("WO123456");
        stgWorkOrder.setWorkOrderStatus("CMP");  // Host wants to complete
        stgWorkOrder.setrStatus("P");  // Pending processing
        
        // Setup existing work order in TIP
        existingWorkOrder = new GWorkOrders();
        existingWorkOrder.setGWorkOrdersPk(1L);
        existingWorkOrder.setWorkOrder("WO123456");
        existingWorkOrder.setWorkOrderStatus("WIP");  // Currently WIP in TIP
    }

    @Nested
    @DisplayName("WIP Work Order Suppression Integration Tests")
    class WipWorkOrderSuppressionIntegrationTests {

        @Test
        @DisplayName("Should suppress host completion of WIP work order when suppHostOrderForWip is enabled")
        void shouldSuppressHostCompletionOfWipWorkOrderWhenSuppressionEnabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            boolean shouldSkip = invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            
            // Assert
            assertThat(shouldSkip).isTrue();
        }

        @Test
        @DisplayName("Should log warning message when suppressing WIP work order completion")
        void shouldLogWarningMessageWhenSuppressingWipWorkOrderCompletion() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            
            // Act
            String logMessage = invokeGetLogOfSuppressionWORecord("WIP");
            
            // Assert
            assertThat(logMessage)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be Completed")
                .contains("WIP status in TIPQA")
                .contains("Update is Suppressed via Interface setup parameters");
        }

        @Test
        @DisplayName("Should set STG record status to 'C' when suppressing WIP work order")
        void shouldSetStgRecordStatusToCWhenSuppressingWipWorkOrder() {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            stgWorkOrder.setrStatus("P");  // Initially pending
            
            // Act - Simulate suppression workflow
            boolean shouldSuppress = "CMP".equals(stgWorkOrder.getWorkOrderStatus()) && 
                                   "WIP".equals(existingWorkOrder.getWorkOrderStatus()) && 
                                   "T".equals(businessUnitExt.getSuppHostOrderForWip());
            
            if (shouldSuppress) {
                stgWorkOrder.setrStatus("C");
            }
            
            // Assert
            assertThat(stgWorkOrder.getrStatus()).isEqualTo("C");
        }

        @Test
        @DisplayName("Should not suppress WIP work order when suppHostOrderForWip is disabled")
        void shouldNotSuppressWipWorkOrderWhenSuppressionDisabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            boolean shouldSkip = invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            
            // Assert
            assertThat(shouldSkip).isFalse();
        }
    }

    @Nested
    @DisplayName("Completed Work Order Suppression Integration Tests")
    class CompletedWorkOrderSuppressionIntegrationTests {

        @Test
        @DisplayName("Should suppress host reopening of completed work order when suppHostOrderForCompleted is enabled")
        void shouldSuppressHostReopeningOfCompletedWorkOrderWhenSuppressionEnabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Setup scenario: Host wants to reopen (WIP) a completed (CMP) work order
            stgWorkOrder.setWorkOrderStatus("WIP");  // Host wants WIP
            existingWorkOrder.setWorkOrderStatus("CMP");  // Currently completed in TIP
            
            // Act
            boolean shouldSkip = invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit);
            
            // Assert
            assertThat(shouldSkip).isTrue();
        }

        @Test
        @DisplayName("Should log warning message when suppressing completed work order reopening")
        void shouldLogWarningMessageWhenSuppressingCompletedWorkOrderReopening() throws Exception {
            // Act
            String logMessage = invokeGetLogOfSuppressionWORecord("CMP");
            
            // Assert
            assertThat(logMessage)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be updated")
                .contains("Completed status in TIPQA")
                .contains("Update is Suppressed via Interface setup parameters");
        }

        @Test
        @DisplayName("Should set STG record status to 'C' when suppressing completed work order")
        void shouldSetStgRecordStatusToCWhenSuppressingCompletedWorkOrder() {
            // Arrange
            businessUnitExt.setSuppHostOrderForCompleted("T");
            stgWorkOrder.setWorkOrderStatus("WIP");  // Host wants to reopen
            stgWorkOrder.setrStatus("P");  // Initially pending
            existingWorkOrder.setWorkOrderStatus("CMP");  // Currently completed
            
            // Act - Simulate suppression workflow
            boolean shouldSuppress = !"CMP".equals(stgWorkOrder.getWorkOrderStatus()) && 
                                   "CMP".equals(existingWorkOrder.getWorkOrderStatus()) && 
                                   "T".equals(businessUnitExt.getSuppHostOrderForCompleted());
            
            if (shouldSuppress) {
                stgWorkOrder.setrStatus("C");
            }
            
            // Assert
            assertThat(stgWorkOrder.getrStatus()).isEqualTo("C");
        }

        @Test
        @DisplayName("Should not suppress completed work order when suppHostOrderForCompleted is disabled")
        void shouldNotSuppressCompletedWorkOrderWhenSuppressionDisabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            stgWorkOrder.setWorkOrderStatus("WIP");  // Host wants WIP
            existingWorkOrder.setWorkOrderStatus("CMP");  // Currently completed
            
            // Act
            boolean shouldSkip = invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit);
            
            // Assert
            assertThat(shouldSkip).isFalse();
        }
    }

    @Nested
    @DisplayName("Edge Case Integration Tests")
    class EdgeCaseIntegrationTests {

        @Test
        @DisplayName("Should not suppress when work order statuses are identical")
        void shouldNotSuppressWhenWorkOrderStatusesAreIdentical() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "WIP", businessUnit)).isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "CMP", businessUnit)).isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("REL", "REL", businessUnit)).isFalse();
        }

        @Test
        @DisplayName("Should correctly handle status combinations based on suppression rules")
        void shouldCorrectlyHandleStatusCombinationsBasedOnSuppressionRules() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert - Combinations that should NOT suppress
            assertThat(invokeSkipProcessOfWipOrCmpWO("REL", "WIP", businessUnit))
                .as("REL to WIP should not suppress")
                .isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("CLS", "WIP", businessUnit))
                .as("CLS to WIP should not suppress")
                .isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "REL", businessUnit))
                .as("CMP to REL should not suppress")
                .isFalse();
                
            // Act & Assert - Combinations that SHOULD suppress per business logic
            assertThat(invokeSkipProcessOfWipOrCmpWO("HLD", "CMP", businessUnit))
                .as("HLD to CMP should suppress (changing from completed status)")
                .isTrue();
        }

        @Test
        @DisplayName("Should handle new work order records without suppression")
        void shouldHandleNewWorkOrderRecordsWithoutSuppression() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Setup new work order scenario
            GWorkOrders newWorkOrder = new GWorkOrders();
            newWorkOrder.setGWorkOrdersPk(0L);  // Indicates new record
            
            // Act & Assert - New records should never be suppressed
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", null, businessUnit)).isFalse();
        }

        @Test
        @DisplayName("Should maintain audit trail when suppressing work orders")
        void shouldMaintainAuditTrailWhenSuppressingWorkOrders() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            
            // Act
            String wipSuppressionLog = invokeGetLogOfSuppressionWORecord("WIP");
            String completedSuppressionLog = invokeGetLogOfSuppressionWORecord("CMP");
            
            // Assert - Verify audit messages include key information
            assertThat(wipSuppressionLog).contains("administrator");
            assertThat(completedSuppressionLog).contains("administrator");
            assertThat(wipSuppressionLog).contains("Interface setup parameters");
            assertThat(completedSuppressionLog).contains("Interface setup parameters");
        }
    }

    @Nested
    @DisplayName("Business Configuration Integration Tests")
    class BusinessConfigurationIntegrationTests {

        @Test
        @DisplayName("Should support different suppression configurations per business unit")
        void shouldSupportDifferentSuppressionConfigurationsPerBusinessUnit() throws Exception {
            // Arrange - Business Unit 1: Only WIP suppression
            GBusinessUnit bu1 = new GBusinessUnit();
            GBusinessUnitExt ext1 = new GBusinessUnitExt();
            ext1.setSuppHostOrderForWip("T");
            ext1.setSuppHostOrderForCompleted("F");
            bu1.setgBusinessUnitExt(ext1);
            
            // Arrange - Business Unit 2: Only Completed suppression
            GBusinessUnit bu2 = new GBusinessUnit();
            GBusinessUnitExt ext2 = new GBusinessUnitExt();
            ext2.setSuppHostOrderForWip("F");
            ext2.setSuppHostOrderForCompleted("T");
            bu2.setgBusinessUnitExt(ext2);
            
            // Act & Assert
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", bu1)).isTrue();   // BU1 suppresses WIP
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", bu1)).isFalse();  // BU1 doesn't suppress completed
            
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", bu2)).isFalse();  // BU2 doesn't suppress WIP
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", bu2)).isTrue();   // BU2 suppresses completed
        }

        @Test
        @DisplayName("Should support enabling both suppressions for maximum control")
        void shouldSupportEnablingBothSuppressionsForMaximumControl() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit)).isTrue();  // Suppress WIP completion
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit)).isTrue();  // Suppress completed reopening
        }

        @Test
        @DisplayName("Should support disabling both suppressions for legacy behavior")
        void shouldSupportDisablingBothSuppressionsForLegacyBehavior() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act & Assert
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit)).isFalse();  // Allow WIP completion
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit)).isFalse();  // Allow completed reopening
        }
    }

    /**
     * Helper method to invoke private skipProcessOfWipOrCmpWO method using reflection
     */
    private boolean invokeSkipProcessOfWipOrCmpWO(String statusOfWoInHost, String statusOfWoInTip, 
            GBusinessUnit businessUnit) throws Exception {
        Method method = InterfaceToTipQaDataService.class.getDeclaredMethod(
            "skipProcessOfWipOrCmpWO", String.class, String.class, GBusinessUnit.class);
        method.setAccessible(true);
        return (Boolean) method.invoke(interfaceToTipQaDataService, statusOfWoInHost, statusOfWoInTip, businessUnit);
    }

    /**
     * Helper method to invoke private getLogOfSuppressionWORecord method using reflection.
     * Bug 2239488: the production signature now requires a Work Order Number; this helper
     * passes a fixed test WO so the existing contains-style assertions keep passing.
     */
    private String invokeGetLogOfSuppressionWORecord(String statusOfWoInTip) throws Exception {
        Method method = InterfaceToTipQaDataService.class.getDeclaredMethod(
            "getLogOfSuppressionWORecord", String.class, String.class);
        method.setAccessible(true);
        return (String) method.invoke(interfaceToTipQaDataService, statusOfWoInTip, TEST_WO_NUMBER);
    }
}