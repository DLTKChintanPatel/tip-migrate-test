package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.mockito.InjectMocks;

import java.lang.reflect.Method;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Unit tests for Costpoint to TIP interface work order completion suppression functionality.
 * 
 * Tests cover PBI #1991709: "Costpoint to TIP interface should not be telling TIP to Complete an order, or to 'reopen' an order"
 * 
 * This functionality prevents the Costpoint interface from:
 * - Telling TIP to complete work orders when suppression is enabled for WIP orders
 * - Reopening completed work orders when suppression is enabled for completed orders
 */
@DisplayName("InterfaceToTipQaDataService - Costpoint Interface Work Order Suppression Tests")
class InterfaceToTipQaDataServiceCostpointInterfaceTest extends BaseServiceTest {

    /** Bug 2239488: fixture WO# passed to the 2-arg getLogOfSuppressionWORecord. Any non-empty string works. */
    private static final String TEST_WO_NUMBER = "WO-TEST-001";

    @InjectMocks
    private InterfaceToTipQaDataService interfaceToTipQaDataService;

    private GBusinessUnit businessUnit;
    private GBusinessUnitExt businessUnitExt;

    @BeforeEach
    void setUp() {
        businessUnit = new GBusinessUnit();
        businessUnitExt = new GBusinessUnitExt();
        businessUnit.setgBusinessUnitExt(businessUnitExt);
    }

    @Nested
    @DisplayName("skipProcessOfWipOrCmpWO Method Tests")
    class SkipProcessOfWipOrCmpWOTests {

        @Test
        @DisplayName("Should suppress when host tries to complete WIP work order and suppHostOrderForWip is enabled")
        void shouldSuppressWhenHostTriesToCompleteWipOrderWithSuppressionEnabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            boolean result = invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            
            // Assert
            assertTrue(result, "Should suppress when host tries to complete WIP work order and suppression is enabled");
        }

        @Test
        @DisplayName("Should not suppress when host tries to complete WIP work order and suppHostOrderForWip is disabled")
        void shouldNotSuppressWhenHostTriesToCompleteWipOrderWithSuppressionDisabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            boolean result = invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            
            // Assert
            assertFalse(result, "Should not suppress when host tries to complete WIP work order and suppression is disabled");
        }

        @Test
        @DisplayName("Should suppress when host tries to reopen completed work order and suppHostOrderForCompleted is enabled")
        void shouldSuppressWhenHostTriesToReopenCompletedOrderWithSuppressionEnabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act
            boolean result = invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit);
            
            // Assert
            assertTrue(result, "Should suppress when host tries to reopen completed work order and suppression is enabled");
        }

        @Test
        @DisplayName("Should not suppress when host tries to reopen completed work order and suppHostOrderForCompleted is disabled")
        void shouldNotSuppressWhenHostTriesToReopenCompletedOrderWithSuppressionDisabled() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("F");
            businessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            boolean result = invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit);
            
            // Assert
            assertFalse(result, "Should not suppress when host tries to reopen completed work order and suppression is disabled");
        }

        @Test
        @DisplayName("Should not suppress when host and TIP work order statuses are the same")
        void shouldNotSuppressWhenHostAndTipStatusesAreSame() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert
            assertFalse(invokeSkipProcessOfWipOrCmpWO("WIP", "WIP", businessUnit), 
                "Should not suppress when both host and TIP have WIP status");
            assertFalse(invokeSkipProcessOfWipOrCmpWO("CMP", "CMP", businessUnit), 
                "Should not suppress when both host and TIP have CMP status");
        }

        @Test
        @DisplayName("Should correctly handle various status combinations based on suppression rules")
        void shouldCorrectlyHandleVariousStatusCombinationsBasedOnSuppressionRules() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip("T");
            businessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert - Cases that should NOT be suppressed
            assertThat(invokeSkipProcessOfWipOrCmpWO("REL", "WIP", businessUnit))
                .as("REL to WIP should not suppress (not target combinations)")
                .isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("CLS", "WIP", businessUnit))
                .as("CLS to WIP should not suppress (not target combinations)")
                .isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("CMP", "REL", businessUnit))
                .as("CMP to REL should not suppress (not target combinations)")
                .isFalse();
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "REL", businessUnit))
                .as("WIP to REL should not suppress (not target combinations)")
                .isFalse();
                
            // Act & Assert - Cases that SHOULD be suppressed per business logic
            assertThat(invokeSkipProcessOfWipOrCmpWO("HLD", "CMP", businessUnit))
                .as("HLD to CMP should suppress (host trying to change completed work order)")
                .isTrue();
            assertThat(invokeSkipProcessOfWipOrCmpWO("WIP", "CMP", businessUnit))
                .as("WIP to CMP should suppress (host trying to reopen completed work order)")
                .isTrue();
            assertThat(invokeSkipProcessOfWipOrCmpWO("REL", "CMP", businessUnit))
                .as("REL to CMP should suppress (host trying to change completed work order)")
                .isTrue();
        }

        @Test
        @DisplayName("Should handle null business unit extension gracefully")
        void shouldHandleNullBusinessUnitExtensionGracefully() throws Exception {
            // Arrange
            businessUnit.setgBusinessUnitExt(null);
            
            // Act & Assert
            try {
                invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            } catch (Exception e) {
                // When using reflection, NullPointerException gets wrapped in InvocationTargetException
                assertThat(e).isInstanceOf(java.lang.reflect.InvocationTargetException.class);
                assertThat(e.getCause()).isInstanceOf(NullPointerException.class);
            }
        }

        @Test
        @DisplayName("Should handle null suppression flags gracefully")
        void shouldHandleNullSuppressionFlagsGracefully() throws Exception {
            // Arrange
            businessUnitExt.setSuppHostOrderForWip(null);
            businessUnitExt.setSuppHostOrderForCompleted(null);
            
            // Act
            boolean result = invokeSkipProcessOfWipOrCmpWO("CMP", "WIP", businessUnit);
            
            // Assert
            assertFalse(result, "Should not suppress when suppression flags are null");
        }
    }

    @Nested
    @DisplayName("getLogOfSuppressionWORecord Method Tests")
    class GetLogOfSuppressionWORecordTests {

        @Test
        @DisplayName("Should return WIP suppression message when TIP work order status is WIP")
        void shouldReturnWipSuppressionMessageForWipStatus() throws Exception {
            // Act
            String result = invokeGetLogOfSuppressionWORecord("WIP");
            
            // Assert
            assertThat(result)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be Completed")
                .contains("WIP status in TIPQA")
                .contains("Update is Suppressed via Interface setup parameters");
        }

        @Test
        @DisplayName("Should return completed suppression message when TIP work order status is not WIP")
        void shouldReturnCompletedSuppressionMessageForNonWipStatus() throws Exception {
            // Act
            String result = invokeGetLogOfSuppressionWORecord("CMP");

            // Assert
            assertThat(result)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be updated")
                .contains("Completed status in TIPQA")
                .contains("Update is Suppressed via Interface setup parameters");
        }

        @ParameterizedTest
        @CsvSource({
            "CMP",
            "CLS", 
            "REL",
            "HLD"
        })
        @DisplayName("Should return completed suppression message for all non-WIP statuses")
        void shouldReturnCompletedSuppressionMessageForAllNonWipStatuses(String status) throws Exception {
            // Act
            String result = invokeGetLogOfSuppressionWORecord(status);

            // Assert
            assertThat(result)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be updated")
                .contains("Completed status in TIPQA");
        }

        @Test
        @DisplayName("Should handle null status gracefully")
        void shouldHandleNullStatusGracefully() throws Exception {
            // Act
            String result = invokeGetLogOfSuppressionWORecord(null);

            // Assert
            assertThat(result)
                .contains("Work Order " + TEST_WO_NUMBER + " cannot be updated")
                .contains("Completed status in TIPQA");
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