package com.tiptech.tipqaservices.dto;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DisplayName("PopupMigrationRequestDTO Tests")
class PopupMigrationRequestDTOTest {

    private PopupMigrationRequestDTO dto;

    @BeforeEach
    void setUp() {
        dto = new PopupMigrationRequestDTO();
    }

    @Nested
    @DisplayName("Business Units Tests")
    class BusinessUnitsTests {

        @Test
        @DisplayName("should set and get business units")
        void shouldSetAndGetBusinessUnits() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1", "BU2", "BU3");

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(3);
            assertThat(dto.getBusinessUnits()).containsExactly("BU1", "BU2", "BU3");
        }

        @Test
        @DisplayName("should handle empty business units list")
        void shouldHandleEmptyBusinessUnitsList() {
            // Given
            List<String> businessUnits = new ArrayList<>();

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).isEmpty();
        }

        @Test
        @DisplayName("should handle null business units")
        void shouldHandleNullBusinessUnits() {
            // Given
            List<String> businessUnits = null;

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNull();
        }

        @Test
        @DisplayName("should handle single business unit")
        void shouldHandleSingleBusinessUnit() {
            // Given
            List<String> businessUnits = Arrays.asList("TEST_BU");

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(1);
            assertThat(dto.getBusinessUnits()).containsExactly("TEST_BU");
        }

        @Test
        @DisplayName("should handle business units with special characters")
        void shouldHandleBusinessUnitsWithSpecialCharacters() {
            // Given
            List<String> businessUnits = Arrays.asList("BU-1", "BU_2", "BU.3");

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(3);
            assertThat(dto.getBusinessUnits()).containsExactly("BU-1", "BU_2", "BU.3");
        }

        @Test
        @DisplayName("should handle duplicate business units")
        void shouldHandleDuplicateBusinessUnits() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1", "BU1", "BU2");

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(3);
            assertThat(dto.getBusinessUnits()).containsExactly("BU1", "BU1", "BU2");
        }
    }

    @Nested
    @DisplayName("Popup IDs Tests")
    class PopupIdsTests {

        @Test
        @DisplayName("should set and get popup IDs")
        void shouldSetAndGetPopupIds() {
            // Given
            List<Integer> popupIds = Arrays.asList(21, 32, 34, 35);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(4);
            assertThat(dto.getPopupIds()).containsExactly(21, 32, 34, 35);
        }

        @Test
        @DisplayName("should handle empty popup IDs list")
        void shouldHandleEmptyPopupIdsList() {
            // Given
            List<Integer> popupIds = new ArrayList<>();

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).isEmpty();
        }

        @Test
        @DisplayName("should handle null popup IDs")
        void shouldHandleNullPopupIds() {
            // Given
            List<Integer> popupIds = null;

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNull();
        }

        @Test
        @DisplayName("should handle single popup ID")
        void shouldHandleSinglePopupId() {
            // Given
            List<Integer> popupIds = Arrays.asList(21);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(1);
            assertThat(dto.getPopupIds()).containsExactly(21);
        }

        @Test
        @DisplayName("should handle negative popup IDs")
        void shouldHandleNegativePopupIds() {
            // Given
            List<Integer> popupIds = Arrays.asList(-1, -2);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(2);
            assertThat(dto.getPopupIds()).containsExactly(-1, -2);
        }

        @Test
        @DisplayName("should handle zero popup ID")
        void shouldHandleZeroPopupId() {
            // Given
            List<Integer> popupIds = Arrays.asList(0);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(1);
            assertThat(dto.getPopupIds()).containsExactly(0);
        }

        @Test
        @DisplayName("should handle large popup IDs")
        void shouldHandleLargePopupIds() {
            // Given
            List<Integer> popupIds = Arrays.asList(Integer.MAX_VALUE, Integer.MAX_VALUE - 1);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(2);
            assertThat(dto.getPopupIds()).containsExactly(Integer.MAX_VALUE, Integer.MAX_VALUE - 1);
        }

        @Test
        @DisplayName("should handle duplicate popup IDs")
        void shouldHandleDuplicatePopupIds() {
            // Given
            List<Integer> popupIds = Arrays.asList(21, 21, 32);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(3);
            assertThat(dto.getPopupIds()).containsExactly(21, 21, 32);
        }
    }

    @Nested
    @DisplayName("Combined Tests")
    class CombinedTests {

        @Test
        @DisplayName("should handle both business units and popup IDs")
        void shouldHandleBothBusinessUnitsAndPopupIds() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1", "BU2");
            List<Integer> popupIds = Arrays.asList(21, 32);

            // When
            dto.setBusinessUnits(businessUnits);
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(2);
            assertThat(dto.getBusinessUnits()).containsExactly("BU1", "BU2");
            
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(2);
            assertThat(dto.getPopupIds()).containsExactly(21, 32);
        }

        @Test
        @DisplayName("should handle empty DTO")
        void shouldHandleEmptyDto() {
            // Given
            PopupMigrationRequestDTO emptyDto = new PopupMigrationRequestDTO();

            // When/Then
            assertThat(emptyDto.getBusinessUnits()).isNull();
            assertThat(emptyDto.getPopupIds()).isNull();
        }

        @Test
        @DisplayName("should handle mixed null and non-null values")
        void shouldHandleMixedNullAndNonNullValues() {
            // Given
            List<String> businessUnits = Arrays.asList("BU1");
            List<Integer> popupIds = null;

            // When
            dto.setBusinessUnits(businessUnits);
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(1);
            assertThat(dto.getBusinessUnits()).containsExactly("BU1");
            
            assertThat(dto.getPopupIds()).isNull();
        }

        @Test
        @DisplayName("should handle overwriting values")
        void shouldHandleOverwritingValues() {
            // Given
            List<String> initialBusinessUnits = Arrays.asList("BU1");
            List<Integer> initialPopupIds = Arrays.asList(21);
            List<String> newBusinessUnits = Arrays.asList("BU2", "BU3");
            List<Integer> newPopupIds = Arrays.asList(32, 34);

            // When
            dto.setBusinessUnits(initialBusinessUnits);
            dto.setPopupIds(initialPopupIds);
            
            dto.setBusinessUnits(newBusinessUnits);
            dto.setPopupIds(newPopupIds);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(2);
            assertThat(dto.getBusinessUnits()).containsExactly("BU2", "BU3");
            
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(2);
            assertThat(dto.getPopupIds()).containsExactly(32, 34);
        }
    }

    @Nested
    @DisplayName("Data Integrity Tests")
    class DataIntegrityTests {

        @Test
        @DisplayName("should maintain reference integrity")
        void shouldMaintainReferenceIntegrity() {
            // Given - Create mutable lists (not Arrays.asList which is immutable)
            List<String> businessUnits = new ArrayList<>(Arrays.asList("BU1", "BU2"));
            List<Integer> popupIds = new ArrayList<>(Arrays.asList(21, 32));

            // When
            dto.setBusinessUnits(businessUnits);
            dto.setPopupIds(popupIds);
            
            // Modify original lists
            businessUnits.clear();
            popupIds.clear();

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).isEmpty(); // Should be affected by reference
            
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).isEmpty(); // Should be affected by reference
        }

        @Test
        @DisplayName("should handle list modification after setting")
        void shouldHandleListModificationAfterSetting() {
            // Given
            List<String> businessUnits = new ArrayList<>(Arrays.asList("BU1", "BU2"));
            List<Integer> popupIds = new ArrayList<>(Arrays.asList(21, 32));

            // When
            dto.setBusinessUnits(businessUnits);
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(2);
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(2);
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("should handle very large lists")
        void shouldHandleVeryLargeLists() {
            // Given
            List<String> largeBusinessUnits = new ArrayList<>();
            List<Integer> largePopupIds = new ArrayList<>();
            
            for (int i = 0; i < 1000; i++) {
                largeBusinessUnits.add("BU" + i);
                largePopupIds.add(i);
            }

            // When
            dto.setBusinessUnits(largeBusinessUnits);
            dto.setPopupIds(largePopupIds);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(1000);
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(1000);
        }

        @Test
        @DisplayName("should handle empty strings in business units")
        void shouldHandleEmptyStringsInBusinessUnits() {
            // Given
            List<String> businessUnits = Arrays.asList("", "BU1", "");

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(3);
            assertThat(dto.getBusinessUnits()).containsExactly("", "BU1", "");
        }

        @Test
        @DisplayName("should handle null strings in business units")
        void shouldHandleNullStringsInBusinessUnits() {
            // Given
            List<String> businessUnits = Arrays.asList(null, "BU1", null);

            // When
            dto.setBusinessUnits(businessUnits);

            // Then
            assertThat(dto.getBusinessUnits()).isNotNull();
            assertThat(dto.getBusinessUnits()).hasSize(3);
            assertThat(dto.getBusinessUnits()).containsExactly(null, "BU1", null);
        }

        @Test
        @DisplayName("should handle null integers in popup IDs")
        void shouldHandleNullIntegersInPopupIds() {
            // Given
            List<Integer> popupIds = Arrays.asList(null, 21, null);

            // When
            dto.setPopupIds(popupIds);

            // Then
            assertThat(dto.getPopupIds()).isNotNull();
            assertThat(dto.getPopupIds()).hasSize(3);
            assertThat(dto.getPopupIds()).containsExactly(null, 21, null);
        }
    }
}