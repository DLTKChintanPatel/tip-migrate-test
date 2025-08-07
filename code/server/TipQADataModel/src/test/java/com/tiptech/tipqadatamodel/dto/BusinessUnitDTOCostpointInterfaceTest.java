package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for BusinessUnitDTO focusing on Costpoint interface work order suppression fields.
 * 
 * Tests cover PBI #1991709: New DTO fields for controlling Costpoint to TIP interface work order completion behavior:
 * - suppHostOrderForWip: Suppress host order updates for WIP work orders
 * - suppHostOrderForCompleted: Suppress host order updates for completed work orders
 */
@DisplayName("BusinessUnitDTO - Costpoint Interface Work Order Suppression Tests")
class BusinessUnitDTOCostpointInterfaceTest {

    private BusinessUnitDTO businessUnitDTO;

    @BeforeEach
    void setUp() {
        businessUnitDTO = new BusinessUnitDTO();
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
            businessUnitDTO.setSuppHostOrderForWip(expectedValue);
            String actualValue = businessUnitDTO.getSuppHostOrderForWip();
            
            // Assert
            assertThat(actualValue).isEqualTo(expectedValue);
        }

        @ParameterizedTest
        @ValueSource(strings = {"T", "F", "", " "})
        @DisplayName("Should handle various string values for suppHostOrderForWip")
        void shouldHandleVariousStringValuesForSuppHostOrderForWip(String value) {
            // Act
            businessUnitDTO.setSuppHostOrderForWip(value);
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo(value);
        }

        @Test
        @DisplayName("Should handle null value for suppHostOrderForWip")
        void shouldHandleNullValueForSuppHostOrderForWip() {
            // Act
            businessUnitDTO.setSuppHostOrderForWip(null);
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isNull();
        }

        @Test
        @DisplayName("Should initialize suppHostOrderForWip as null by default")
        void shouldInitializeSuppHostOrderForWipAsNullByDefault() {
            // Act
            BusinessUnitDTO newDTO = new BusinessUnitDTO();
            
            // Assert
            assertThat(newDTO.getSuppHostOrderForWip()).isNull();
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
            businessUnitDTO.setSuppHostOrderForCompleted(expectedValue);
            String actualValue = businessUnitDTO.getSuppHostOrderForCompleted();
            
            // Assert
            assertThat(actualValue).isEqualTo(expectedValue);
        }

        @ParameterizedTest
        @ValueSource(strings = {"T", "F", "", " "})
        @DisplayName("Should handle various string values for suppHostOrderForCompleted")
        void shouldHandleVariousStringValuesForSuppHostOrderForCompleted(String value) {
            // Act
            businessUnitDTO.setSuppHostOrderForCompleted(value);
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo(value);
        }

        @Test
        @DisplayName("Should handle null value for suppHostOrderForCompleted")
        void shouldHandleNullValueForSuppHostOrderForCompleted() {
            // Act
            businessUnitDTO.setSuppHostOrderForCompleted(null);
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isNull();
        }

        @Test
        @DisplayName("Should initialize suppHostOrderForCompleted as null by default")
        void shouldInitializeSuppHostOrderForCompletedAsNullByDefault() {
            // Act
            BusinessUnitDTO newDTO = new BusinessUnitDTO();
            
            // Assert
            assertThat(newDTO.getSuppHostOrderForCompleted()).isNull();
        }
    }

    @Nested
    @DisplayName("GBusinessUnitExt Integration Tests")
    class GBusinessUnitExtIntegrationTests {

        @Test
        @DisplayName("Should set and get GBusinessUnitExt object correctly")
        void shouldSetAndGetGBusinessUnitExtObjectCorrectly() {
            // Arrange
            GBusinessUnitExt gBusinessUnitExt = new GBusinessUnitExt();
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("F");
            
            // Act
            businessUnitDTO.setgBusinessUnitExt(gBusinessUnitExt);
            
            // Assert
            assertThat(businessUnitDTO.getgBusinessUnitExt()).isEqualTo(gBusinessUnitExt);
            assertThat(businessUnitDTO.getgBusinessUnitExt().getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(businessUnitDTO.getgBusinessUnitExt().getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle null GBusinessUnitExt object correctly")
        void shouldHandleNullGBusinessUnitExtObjectCorrectly() {
            // Act
            businessUnitDTO.setgBusinessUnitExt(null);
            
            // Assert
            assertThat(businessUnitDTO.getgBusinessUnitExt()).isNull();
        }

        @Test
        @DisplayName("Should support data transfer between DTO and domain extension object")
        void shouldSupportDataTransferBetweenDtoAndDomainExtensionObject() {
            // Arrange
            GBusinessUnitExt gBusinessUnitExt = new GBusinessUnitExt();
            gBusinessUnitExt.setSuppHostOrderForWip("T");
            gBusinessUnitExt.setSuppHostOrderForCompleted("T");
            
            // Act - Transfer from domain to DTO
            businessUnitDTO.setgBusinessUnitExt(gBusinessUnitExt);
            businessUnitDTO.setSuppHostOrderForWip(gBusinessUnitExt.getSuppHostOrderForWip());
            businessUnitDTO.setSuppHostOrderForCompleted(gBusinessUnitExt.getSuppHostOrderForCompleted());
            
            // Assert - Verify data consistency
            assertThat(businessUnitDTO.getSuppHostOrderForWip())
                .isEqualTo(businessUnitDTO.getgBusinessUnitExt().getSuppHostOrderForWip());
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted())
                .isEqualTo(businessUnitDTO.getgBusinessUnitExt().getSuppHostOrderForCompleted());
        }
    }

    @Nested
    @DisplayName("Business Logic Integration Tests")
    class BusinessLogicIntegrationTests {

        @Test
        @DisplayName("Should support independent configuration of both suppression flags")
        void shouldSupportIndependentConfigurationOfBothSuppressionFlags() {
            // Arrange & Act
            businessUnitDTO.setSuppHostOrderForWip("T");
            businessUnitDTO.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should support enabling both suppression flags simultaneously")
        void shouldSupportEnablingBothSuppressionFlagsSimultaneously() {
            // Arrange & Act
            businessUnitDTO.setSuppHostOrderForWip("T");
            businessUnitDTO.setSuppHostOrderForCompleted("T");
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should support disabling both suppression flags simultaneously")
        void shouldSupportDisablingBothSuppressionFlagsSimultaneously() {
            // Arrange & Act
            businessUnitDTO.setSuppHostOrderForWip("F");
            businessUnitDTO.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("F");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should maintain field independence when modifying one flag")
        void shouldMaintainFieldIndependenceWhenModifyingOneFlag() {
            // Arrange
            businessUnitDTO.setSuppHostOrderForWip("T");
            businessUnitDTO.setSuppHostOrderForCompleted("T");
            
            // Act
            businessUnitDTO.setSuppHostOrderForWip("F");
            
            // Assert
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("F");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted())
                .as("Completed suppression flag should remain unchanged")
                .isEqualTo("T");
        }
    }

    @Nested
    @DisplayName("DTO State Tests")
    class DTOStateTests {

        @Test
        @DisplayName("Should maintain all existing DTO functionality with new fields")
        void shouldMaintainAllExistingDtoFunctionalityWithNewFields() {
            // Arrange & Act
            businessUnitDTO.setBusinessUnit("TEST_BU");
            businessUnitDTO.setBusinessUnitDesc("Test Business Unit");
            businessUnitDTO.setBusinessUnitRev(1L);
            businessUnitDTO.setSuppHostOrderForWip("T");
            businessUnitDTO.setSuppHostOrderForCompleted("F");
            
            // Assert
            assertThat(businessUnitDTO.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(businessUnitDTO.getBusinessUnitDesc()).isEqualTo("Test Business Unit");
            assertThat(businessUnitDTO.getBusinessUnitRev()).isEqualTo(1L);
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should maintain DTO state with new fields set")
        void shouldMaintainDtoStateWithNewFieldsSet() {
            // Arrange
            businessUnitDTO.setSuppHostOrderForWip("T");
            businessUnitDTO.setSuppHostOrderForCompleted("F");
            
            // Act
            String toStringResult = businessUnitDTO.toString();
            
            // Assert - Verify fields are maintained correctly in the DTO
            assertThat(businessUnitDTO.getSuppHostOrderForWip()).isEqualTo("T");
            assertThat(businessUnitDTO.getSuppHostOrderForCompleted()).isEqualTo("F");
            assertThat(toStringResult).isNotEmpty();
        }
    }
}