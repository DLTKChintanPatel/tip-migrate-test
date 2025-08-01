package com.tiptech.tipqadatamodel.domain;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.TimeZone;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for GBusinessUnitExt domain object focusing on Costpoint interface work order suppression fields.
 * 
 * Tests cover PBI #1991709: New fields for controlling Costpoint to TIP interface work order completion behavior:
 * - suppHostOrderForWip: Suppress host order updates for WIP work orders
 * - suppHostOrderForCompleted: Suppress host order updates for completed work orders
 */
@DisplayName("GBusinessUnitExt - Costpoint Interface Work Order Suppression Tests")
class GBusinessUnitExtCostpointInterfaceTest {

    private GBusinessUnitExt gBusinessUnitExt;

    @BeforeEach
    void setUp() {
        gBusinessUnitExt = new GBusinessUnitExt();
    }

    @Nested
    @DisplayName("Constructor Tests")
    class ConstructorTests {

        @Test
        @DisplayName("Should initialize with default timezone when created")
        void shouldInitializeWithDefaultTimezoneWhenCreated() {
            // Act
            GBusinessUnitExt newInstance = new GBusinessUnitExt();
            
            // Assert
            assertThat(newInstance.getTimeZoneId()).isEqualTo(TimeZone.getDefault().getID());
        }

        @Test
        @DisplayName("Should initialize suppression fields as null by default")
        void shouldInitializeSuppressionFieldsAsNullByDefault() {
            // Act
            GBusinessUnitExt newInstance = new GBusinessUnitExt();
            
            // Assert
            assertThat(newInstance.getSuppHostOrderForWip()).isNull();
            assertThat(newInstance.getSuppHostOrderForCompleted()).isNull();
        }
    }

    @Nested
    @DisplayName("SuppHostOrderForWip Field Tests")
    class SuppHostOrderForWipTests {

        @Test
        @DisplayName("Should set and get suppHostOrderForWip field correctly")
        void shouldSetAndGetSuppHostOrderForWipFieldCorrectly() {
            // Arrange
            String expectedValue = "T";
            
            // Act
            gBusinessUnitExt.setSuppHostOrderForWip(expectedValue);
            String actualValue = gBusinessUnitExt.getSuppHostOrderForWip();
            
            // Assert
            assertThat(actualValue).isEqualTo(expectedValue);
        }

        @ParameterizedTest
        @ValueSource(strings = {"T", "F", "", " "})
        @DisplayName("Should handle various string values for suppHostOrderForWip")
        void shouldHandleVariousStringValuesForSuppHostOrderForWip(String value) {
            // Act
            gBusinessUnitExt.setSuppHostOrderForWip(value);
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo(value);
        }

        @Test
        @DisplayName("Should handle null value for suppHostOrderForWip")
        void shouldHandleNullValueForSuppHostOrderForWip() {
            // Act
            gBusinessUnitExt.setSuppHostOrderForWip(null);
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isNull();
        }

        @Test
        @DisplayName("Should support business logic check for WIP suppression enabled")
        void shouldSupportBusinessLogicCheckForWipSuppressionEnabled() {
            // Arrange
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            
            // Act & Assert
            assertThat("T".equals(gBusinessUnitExt.getSuppHostOrderForWip()))
                .as("WIP suppression should be enabled when set to 'T'")
                .isTrue();
        }

        @Test
        @DisplayName("Should support business logic check for WIP suppression disabled")
        void shouldSupportBusinessLogicCheckForWipSuppressionDisabled() {
            // Arrange
            gBusinessUnitExt.setSuppHostOrderForWip("F");
            
            // Act & Assert
            assertThat("T".equals(gBusinessUnitExt.getSuppHostOrderForWip()))
                .as("WIP suppression should be disabled when set to 'F'")
                .isFalse();
        }
    }

    @Nested
    @DisplayName("SuppHostOrderForCompleted Field Tests")
    class SuppHostOrderForCompletedTests {

        @Test
        @DisplayName("Should set and get suppHostOrderForCompleted field correctly")
        void shouldSetAndGetSuppHostOrderForCompletedFieldCorrectly() {
            // Arrange
            String expectedValue = "T";
            
            // Act
            gBusinessUnitExt.setSuppHostOrderForCompleted(expectedValue);
            String actualValue = gBusinessUnitExt.getSuppHostOrderForCompleted();
            
            // Assert
            assertThat(actualValue).isEqualTo(expectedValue);
        }

        @ParameterizedTest
        @ValueSource(strings = {"T", "F", "", " "})
        @DisplayName("Should handle various string values for suppHostOrderForCompleted")
        void shouldHandleVariousStringValuesForSuppHostOrderForCompleted(String value) {
            // Act
            gBusinessUnitExt.setSuppHostOrderForCompleted(value);
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo(value);
        }

        @Test
        @DisplayName("Should handle null value for suppHostOrderForCompleted")
        void shouldHandleNullValueForSuppHostOrderForCompleted() {
            // Act
            gBusinessUnitExt.setSuppHostOrderForCompleted(null);
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isNull();
        }

        @Test
        @DisplayName("Should support business logic check for completed suppression enabled")
        void shouldSupportBusinessLogicCheckForCompletedSuppressionEnabled() {
            // Arrange
            gBusinessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act & Assert
            assertThat("T".equals(gBusinessUnitExt.getSuppHostOrderForCompleted()))
                .as("Completed suppression should be enabled when set to 'T'")
                .isTrue();
        }

        @Test
        @DisplayName("Should support business logic check for completed suppression disabled")
        void shouldSupportBusinessLogicCheckForCompletedSuppressionDisabled() {
            // Arrange
            gBusinessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act & Assert
            assertThat("T".equals(gBusinessUnitExt.getSuppHostOrderForCompleted()))
                .as("Completed suppression should be disabled when set to 'F'")
                .isFalse();
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("Should support independent configuration of both suppression flags")
        void shouldSupportIndependentConfigurationOfBothSuppressionFlags() {
            // Arrange & Act
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should support enabling both suppression flags simultaneously")
        void shouldSupportEnablingBothSuppressionFlagsSimultaneously() {
            // Arrange & Act
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should support disabling both suppression flags simultaneously")
        void shouldSupportDisablingBothSuppressionFlagsSimultaneously() {
            // Arrange & Act
            gBusinessUnitExt.setSuppHostOrderForWip("F");
            gBusinessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("F");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should maintain field independence when modifying one flag")
        void shouldMaintainFieldIndependenceWhenModifyingOneFlag() {
            // Arrange
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act
            gBusinessUnitExt.setSuppHostOrderForWip("F");
            
            // Assert
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("F");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted())
                .as("Completed suppression flag should remain unchanged")
                .isEqualTo("T");
        }
    }

    @Nested
    @DisplayName("Object State Tests")
    class ObjectStateTests {

        @Test
        @DisplayName("Should maintain all existing functionality with new fields")
        void shouldMaintainAllExistingFunctionalityWithNewFields() {
            // Arrange & Act
            gBusinessUnitExt.setBusinessUnit("TEST_BU");
            gBusinessUnitExt.setBusinessUnitRev(1L);
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(gBusinessUnitExt.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(gBusinessUnitExt.getBusinessUnitRev()).isEqualTo(1L);
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle GBusinessUnit relationship correctly with new fields")
        void shouldHandleGBusinessUnitRelationshipCorrectlyWithNewFields() {
            // Arrange
            GBusinessUnit parentBusinessUnit = new GBusinessUnit();
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act
            gBusinessUnitExt.setgBusinessUnit(parentBusinessUnit);
            
            // Assert
            assertThat(gBusinessUnitExt.getgBusinessUnit()).isEqualTo(parentBusinessUnit);
            assertThat(gBusinessUnitExt.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(gBusinessUnitExt.getSuppHostOrderForCompleted()).isEqualTo("T");
        }
    }
}