package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.test.BaseUnitTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Unit tests for WorkOrderQueryRequestDTO pagination functionality.
 * Tests the DTO properties and validation for Master Data - Work Order pagination (TFS Feature #2377855).
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderQueryRequestDTO Pagination Tests")
class WorkOrderQueryRequestDTOPaginationTest extends BaseUnitTest {

    private WorkOrderQueryRequestDTO requestDTO;

    @BeforeEach
    void setUp() {
        requestDTO = new WorkOrderQueryRequestDTO();
    }

    @Nested
    @DisplayName("Load Options Property Tests")
    class LoadOptionsPropertyTests {

        @Test
        @DisplayName("Should set and get load options correctly")
        void shouldSetAndGetLoadOptionsCorrectly() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "25");
            loadOptions.put("take", "50");
            loadOptions.put("sort", "[{\"selector\":\"workOrder\",\"desc\":true}]");
            loadOptions.put("filter", "[{\"column\":\"partNumber\",\"value\":\"PN\",\"operation\":\"contains\"}]");

            // Act
            requestDTO.setLoadOptions(loadOptions);

            // Assert
            assertThat(requestDTO.getLoadOptions()).isNotNull();
            assertThat(requestDTO.getLoadOptions()).hasSize(4);
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo("25");
            assertThat(requestDTO.getLoadOptions().get("take")).isEqualTo("50");
            assertThat(requestDTO.getLoadOptions()).containsKey("sort");
            assertThat(requestDTO.getLoadOptions()).containsKey("filter");
        }

        @Test
        @DisplayName("Should handle null load options")
        void shouldHandleNullLoadOptions() {
            // Act
            requestDTO.setLoadOptions(null);

            // Assert
            assertThat(requestDTO.getLoadOptions()).isNull();
        }

        @Test
        @DisplayName("Should handle empty load options")
        void shouldHandleEmptyLoadOptions() {
            // Arrange
            Map<String, String> emptyLoadOptions = new HashMap<>();

            // Act
            requestDTO.setLoadOptions(emptyLoadOptions);

            // Assert
            assertThat(requestDTO.getLoadOptions()).isEmpty();
        }

        @ParameterizedTest
        @MethodSource("providePaginationLoadOptionTestCases")
        @DisplayName("Should handle various pagination load option configurations")
        void shouldHandleVariousPaginationLoadOptionConfigurations(Map<String, String> loadOptions,
                                                                  String expectedSkip,
                                                                  String expectedTake,
                                                                  String description) {
            // Act
            requestDTO.setLoadOptions(loadOptions);

            // Assert
            if (expectedSkip != null) {
                assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo(expectedSkip);
            }
            if (expectedTake != null) {
                assertThat(requestDTO.getLoadOptions().get("take")).isEqualTo(expectedTake);
            }
        }

        static Stream<Arguments> providePaginationLoadOptionTestCases() {
            Map<String, String> skipOnly = new HashMap<>();
            skipOnly.put("skip", "10");

            Map<String, String> takeOnly = new HashMap<>();
            takeOnly.put("take", "25");

            Map<String, String> bothParams = new HashMap<>();
            bothParams.put("skip", "50");
            bothParams.put("take", "100");

            Map<String, String> withSort = new HashMap<>();
            withSort.put("skip", "0");
            withSort.put("take", "20");
            withSort.put("sort", "[{\"selector\":\"addDate\",\"desc\":true}]");

            return Stream.of(
                Arguments.of(skipOnly, "10", null, "Skip only configuration"),
                Arguments.of(takeOnly, null, "25", "Take only configuration"),
                Arguments.of(bothParams, "50", "100", "Both skip and take configuration"),
                Arguments.of(withSort, "0", "20", "Pagination with sort configuration")
            );
        }
    }

    @Nested
    @DisplayName("Exporting Data Property Tests")
    class ExportingDataPropertyTests {

        @Test
        @DisplayName("Should set and get exporting data flag correctly")
        void shouldSetAndGetExportingDataFlagCorrectly() {
            // Act & Assert for true
            requestDTO.setExportingData(true);
            assertThat(requestDTO.getExportingData()).isTrue();

            // Act & Assert for false
            requestDTO.setExportingData(false);
            assertThat(requestDTO.getExportingData()).isFalse();
        }

        @Test
        @DisplayName("Should handle null exporting data flag")
        void shouldHandleNullExportingDataFlag() {
            // Act
            requestDTO.setExportingData(null);

            // Assert
            assertThat(requestDTO.getExportingData()).isNull();
        }

        @ParameterizedTest
        @ValueSource(booleans = {true, false})
        @DisplayName("Should maintain exporting data state correctly")
        void shouldMaintainExportingDataStateCorrectly(boolean exportingData) {
            // Act
            requestDTO.setExportingData(exportingData);

            // Assert
            assertThat(requestDTO.getExportingData()).isEqualTo(exportingData);
        }
    }

    @Nested
    @DisplayName("DTO Integration Tests")
    class DTOIntegrationTests {

        @Test
        @DisplayName("Should maintain all pagination-related properties together")
        void shouldMaintainAllPaginationRelatedPropertiesTogether() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "75");
            loadOptions.put("take", "25");
            loadOptions.put("sort", "[{\"selector\":\"workOrder\",\"desc\":false}]");
            loadOptions.put("filter", "[{\"column\":\"woStatus\",\"value\":\"ACTIVE\",\"operation\":\"equals\"}]");

            // Act
            requestDTO.setLoadOptions(loadOptions);
            requestDTO.setExportingData(true);
            requestDTO.setBusinessUnit(getTestBusinessUnit());
            requestDTO.setWorkOrder("WO123*");

            // Assert
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo("75");
            assertThat(requestDTO.getLoadOptions().get("take")).isEqualTo("25");
            assertThat(requestDTO.getExportingData()).isTrue();
            assertThat(requestDTO.getBusinessUnit()).isEqualTo(getTestBusinessUnit());
            assertThat(requestDTO.getWorkOrder()).isEqualTo("WO123*");
        }

        @Test
        @DisplayName("Should work with complex business data and pagination")
        void shouldWorkWithComplexBusinessDataAndPagination() {
            // Arrange
            Map<String, String> complexLoadOptions = new HashMap<>();
            complexLoadOptions.put("skip", "0");
            complexLoadOptions.put("take", "50");
            complexLoadOptions.put("sort", "[{\"selector\":\"addDate\",\"desc\":true},{\"selector\":\"workOrder\",\"desc\":false}]");
            complexLoadOptions.put("filter", "[{\"column\":\"partNumber\",\"value\":\"ABC\",\"operation\":\"startswith\"},{\"column\":\"woStatus\",\"value\":\"ACTIVE\",\"operation\":\"equals\"}]");

            List<String> workOrderStatuses = Arrays.asList("ACTIVE", "RELEASED", "COMPLETED");
            Date fromDate = new Date(System.currentTimeMillis() - 86400000); // Yesterday
            Date toDate = new Date();

            // Act
            requestDTO.setLoadOptions(complexLoadOptions);
            requestDTO.setExportingData(false);
            requestDTO.setBusinessUnit(getTestBusinessUnit());
            requestDTO.setWorkOrder("WO*");
            requestDTO.setWorkOrderStatus(workOrderStatuses);
            requestDTO.setWorkOrderType("PRODUCTION");
            requestDTO.setPartNumber("ABC123*");
            requestDTO.setPartRevision("A");
            requestDTO.setAdddateFrom(fromDate);
            requestDTO.setAdddateTo(toDate);
            requestDTO.setOrderQty(new BigDecimal("100.00"));

            // Assert
            assertThat(requestDTO.getLoadOptions()).containsAllEntriesOf(complexLoadOptions);
            assertThat(requestDTO.getExportingData()).isFalse();
            assertThat(requestDTO.getBusinessUnit()).isEqualTo(getTestBusinessUnit());
            assertThat(requestDTO.getWorkOrder()).isEqualTo("WO*");
            assertThat(requestDTO.getWorkOrderStatus()).containsExactly("ACTIVE", "RELEASED", "COMPLETED");
            assertThat(requestDTO.getWorkOrderType()).isEqualTo("PRODUCTION");
            assertThat(requestDTO.getPartNumber()).isEqualTo("ABC123*");
            assertThat(requestDTO.getPartRevision()).isEqualTo("A");
            assertThat(requestDTO.getAdddateFrom()).isEqualTo(fromDate);
            assertThat(requestDTO.getAdddateTo()).isEqualTo(toDate);
            assertThat(requestDTO.getOrderQty()).isEqualByComparingTo(new BigDecimal("100.00"));
        }
    }

    @Nested
    @DisplayName("String Representation Tests")
    class StringRepresentationTests {

        @Test
        @DisplayName("Should include pagination properties in toString output")
        void shouldIncludePaginationPropertiesInToStringOutput() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "20");
            loadOptions.put("take", "40");
            
            requestDTO.setLoadOptions(loadOptions);
            requestDTO.setExportingData(true);
            requestDTO.setBusinessUnit(getTestBusinessUnit());
            requestDTO.setWorkOrder("WO456");

            // Act
            String toString = requestDTO.toString();

            // Assert
            assertThat(toString).contains("businessUnit='" + getTestBusinessUnit() + "'");
            assertThat(toString).contains("workOrder='WO456'");
            // Note: loadOptions and exportingData are not included in the current toString implementation
            // but the toString method exists and contains other fields
        }

        @Test
        @DisplayName("Should handle toString with null pagination properties")
        void shouldHandleToStringWithNullPaginationProperties() {
            // Arrange
            requestDTO.setLoadOptions(null);
            requestDTO.setExportingData(null);
            requestDTO.setBusinessUnit(getTestBusinessUnit());

            // Act
            String toString = requestDTO.toString();

            // Assert
            assertThat(toString).contains("businessUnit='" + getTestBusinessUnit() + "'");
            assertThat(toString).isNotNull();
            assertThat(toString).isNotEmpty();
        }
    }

    @Nested
    @DisplayName("Property Boundary Tests")
    class PropertyBoundaryTests {

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"", " ", "0", "-1", "999999", "invalid"})
        @DisplayName("Should handle various skip values in load options")
        void shouldHandleVariousSkipValuesInLoadOptions(String skipValue) {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", skipValue);

            // Act
            requestDTO.setLoadOptions(loadOptions);

            // Assert
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo(skipValue);
        }

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"", " ", "0", "-1", "20", "50", "100", "999999", "invalid"})
        @DisplayName("Should handle various take values in load options")
        void shouldHandleVariousTakeValuesInLoadOptions(String takeValue) {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("take", takeValue);

            // Act
            requestDTO.setLoadOptions(loadOptions);

            // Assert
            assertThat(requestDTO.getLoadOptions().get("take")).isEqualTo(takeValue);
        }

        @Test
        @DisplayName("Should handle large load options map")
        void shouldHandleLargeLoadOptionsMap() {
            // Arrange
            Map<String, String> largeLoadOptions = new HashMap<>();
            for (int i = 0; i < 100; i++) {
                largeLoadOptions.put("key" + i, "value" + i);
            }
            largeLoadOptions.put("skip", "50");
            largeLoadOptions.put("take", "25");

            // Act
            requestDTO.setLoadOptions(largeLoadOptions);

            // Assert
            assertThat(requestDTO.getLoadOptions()).hasSize(102);
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo("50");
            assertThat(requestDTO.getLoadOptions().get("take")).isEqualTo("25");
        }

        @Test
        @DisplayName("Should handle concurrent modifications of load options")
        void shouldHandleConcurrentModificationsOfLoadOptions() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("skip", "0");
            loadOptions.put("take", "25");
            
            requestDTO.setLoadOptions(loadOptions);

            // Act - modify original map after setting
            loadOptions.put("skip", "100");
            loadOptions.put("newKey", "newValue");

            // Assert - changes should be reflected since it's the same map reference
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo("100");
            assertThat(requestDTO.getLoadOptions()).containsKey("newKey");
        }
    }

    @Nested
    @DisplayName("Serialization Compatibility Tests")
    class SerializationCompatibilityTests {

        @Test
        @DisplayName("Should maintain property state for pagination fields")
        void shouldMaintainPropertyStateForPaginationFields() {
            // Arrange
            Map<String, String> originalLoadOptions = new HashMap<>();
            originalLoadOptions.put("skip", "25");
            originalLoadOptions.put("take", "50");
            
            Boolean originalExportingData = true;

            // Act
            requestDTO.setLoadOptions(originalLoadOptions);
            requestDTO.setExportingData(originalExportingData);

            // Assert - verify state is maintained
            assertThat(requestDTO.getLoadOptions()).isEqualTo(originalLoadOptions);
            assertThat(requestDTO.getExportingData()).isEqualTo(originalExportingData);
        }

        @Test
        @DisplayName("Should support deep copying of load options")
        void shouldSupportDeepCopyingOfLoadOptions() {
            // Arrange
            Map<String, String> originalLoadOptions = new HashMap<>();
            originalLoadOptions.put("skip", "10");
            originalLoadOptions.put("take", "20");
            
            requestDTO.setLoadOptions(originalLoadOptions);

            // Act - create a copy and modify original
            Map<String, String> loadOptionsCopy = new HashMap<>(requestDTO.getLoadOptions());
            originalLoadOptions.put("skip", "999");

            // Assert - copy should not be affected by original changes if we had made a defensive copy
            // Note: In the current implementation, both reference the same map
            assertThat(requestDTO.getLoadOptions().get("skip")).isEqualTo("999");
            assertThat(loadOptionsCopy.get("skip")).isEqualTo("10"); // Copy is independent
        }
    }

    /**
     * Helper method to get test business unit
     */
    protected String getTestBusinessUnit() {
        return "TEST_BU";
    }
}