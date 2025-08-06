package com.tiptech.tipqadatamodel.dto;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;

@DisplayName("FindFormPoListRequestDTO Tests")
class FindFormPoListRequestDTOTest {

    private FindFormPoListRequestDTO dto;

    @BeforeEach
    void setUp() {
        dto = new FindFormPoListRequestDTO();
    }

    @Nested
    @DisplayName("Pagination Property Tests")
    class PaginationPropertyTests {

        @Test
        @DisplayName("should set and get skipRows correctly")
        void shouldSetAndGetSkipRowsCorrectly() {
            // Arrange
            Long expectedSkipRows = 10L;
            
            // Act
            dto.setSkipRows(expectedSkipRows);
            
            // Assert
            assertThat(dto.getSkipRows()).isEqualTo(expectedSkipRows);
        }

        @Test
        @DisplayName("should set and get takeRows correctly")
        void shouldSetAndGetTakeRowsCorrectly() {
            // Arrange
            Long expectedTakeRows = 20L;
            
            // Act
            dto.setTakeRows(expectedTakeRows);
            
            // Assert
            assertThat(dto.getTakeRows()).isEqualTo(expectedTakeRows);
        }

        @Test
        @DisplayName("should set and get requireTotalCount correctly")
        void shouldSetAndGetRequireTotalCountCorrectly() {
            // Arrange
            Boolean expectedRequireTotalCount = true;
            
            // Act
            dto.setRequireTotalCount(expectedRequireTotalCount);
            
            // Assert
            assertThat(dto.getRequireTotalCount()).isEqualTo(expectedRequireTotalCount);
        }

        @Test
        @DisplayName("should set and get exportingData correctly")
        void shouldSetAndGetExportingDataCorrectly() {
            // Arrange
            Boolean expectedExportingData = false;
            
            // Act
            dto.setExportingData(expectedExportingData);
            
            // Assert
            assertThat(dto.getExportingData()).isEqualTo(expectedExportingData);
        }

        @Test
        @DisplayName("should handle null values for pagination properties")
        void shouldHandleNullValuesForPaginationProperties() {
            // Act & Assert
            assertDoesNotThrow(() -> {
                dto.setSkipRows(null);
                dto.setTakeRows(null);
                dto.setRequireTotalCount(null);
                dto.setExportingData(null);
                
                assertThat(dto.getSkipRows()).isNull();
                assertThat(dto.getTakeRows()).isNull();
                assertThat(dto.getRequireTotalCount()).isNull();
                assertThat(dto.getExportingData()).isNull();
            });
        }
    }

    @Nested
    @DisplayName("LoadOptions Property Tests")
    class LoadOptionsPropertyTests {

        @Test
        @DisplayName("should set and get loadOptions correctly")
        void shouldSetAndGetLoadOptionsCorrectly() {
            // Arrange
            Map<String, String> expectedLoadOptions = new HashMap<>();
            expectedLoadOptions.put("take", "10");
            expectedLoadOptions.put("skip", "0");
            expectedLoadOptions.put("sort", "[{\"selector\":\"poNumber\",\"desc\":false}]");
            
            // Act
            dto.setLoadOptions(expectedLoadOptions);
            
            // Assert
            assertThat(dto.getLoadOptions()).isEqualTo(expectedLoadOptions);
            assertThat(dto.getLoadOptions().get("take")).isEqualTo("10");
            assertThat(dto.getLoadOptions().get("skip")).isEqualTo("0");
            assertThat(dto.getLoadOptions().get("sort")).contains("poNumber");
        }

        @Test
        @DisplayName("should handle empty loadOptions map")
        void shouldHandleEmptyLoadOptionsMap() {
            // Arrange
            Map<String, String> emptyLoadOptions = new HashMap<>();
            
            // Act
            dto.setLoadOptions(emptyLoadOptions);
            
            // Assert
            assertThat(dto.getLoadOptions()).isNotNull();
            assertThat(dto.getLoadOptions()).isEmpty();
        }

        @Test
        @DisplayName("should handle null loadOptions")
        void shouldHandleNullLoadOptions() {
            // Act & Assert
            assertDoesNotThrow(() -> {
                dto.setLoadOptions(null);
                assertThat(dto.getLoadOptions()).isNull();
            });
        }

        @Test
        @DisplayName("should handle loadOptions with pagination parameters")
        void shouldHandleLoadOptionsWithPaginationParameters() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("take", "25");
            loadOptions.put("skip", "50");
            loadOptions.put("requireTotalCount", "true");
            
            // Act
            dto.setLoadOptions(loadOptions);
            
            // Assert
            assertThat(dto.getLoadOptions().get("take")).isEqualTo("25");
            assertThat(dto.getLoadOptions().get("skip")).isEqualTo("50");
            assertThat(dto.getLoadOptions().get("requireTotalCount")).isEqualTo("true");
        }

        @Test
        @DisplayName("should handle loadOptions with sorting parameters")
        void shouldHandleLoadOptionsWithSortingParameters() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("sort", "[{\"selector\":\"partNumber\",\"desc\":true}]");
            
            // Act
            dto.setLoadOptions(loadOptions);
            
            // Assert
            assertThat(dto.getLoadOptions().get("sort")).contains("partNumber");
            assertThat(dto.getLoadOptions().get("sort")).contains("desc");
            assertThat(dto.getLoadOptions().get("sort")).contains("true");
        }

        @Test
        @DisplayName("should handle loadOptions with filtering parameters")
        void shouldHandleLoadOptionsWithFilteringParameters() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("filter", "[\"poNumber\",\"contains\",\"PO001\"]");
            
            // Act
            dto.setLoadOptions(loadOptions);
            
            // Assert
            assertThat(dto.getLoadOptions().get("filter")).contains("poNumber");
            assertThat(dto.getLoadOptions().get("filter")).contains("contains");
            assertThat(dto.getLoadOptions().get("filter")).contains("PO001");
        }
    }

    @Nested
    @DisplayName("Existing Property Tests")
    class ExistingPropertyTests {

        @Test
        @DisplayName("should maintain existing poNumber functionality")
        void shouldMaintainExistingPoNumberFunctionality() {
            // Arrange
            String expectedPoNumber = "PO123456";
            
            // Act
            dto.setPoNumber(expectedPoNumber);
            
            // Assert
            assertThat(dto.getPoNumber()).isEqualTo(expectedPoNumber);
        }

        @Test
        @DisplayName("should maintain existing partNumber functionality")
        void shouldMaintainExistingPartNumberFunctionality() {
            // Arrange
            String expectedPartNumber = "PART789";
            
            // Act
            dto.setPartNumber(expectedPartNumber);
            
            // Assert
            assertThat(dto.getPartNumber()).isEqualTo(expectedPartNumber);
        }

        @Test
        @DisplayName("should maintain existing supplier functionality")
        void shouldMaintainExistingSupplierFunctionality() {
            // Arrange
            String expectedSupplier = "SUPPLIER001";
            
            // Act
            dto.setSupplier(expectedSupplier);
            
            // Assert
            assertThat(dto.getSupplier()).isEqualTo(expectedSupplier);
        }

        @Test
        @DisplayName("should maintain existing numeric field functionality")
        void shouldMaintainExistingNumericFieldFunctionality() {
            // Arrange
            long expectedReleaseNumber = 1L;
            long expectedPoLineNumber = 2L;
            
            // Act
            dto.setReleaseNumber(expectedReleaseNumber);
            dto.setPoLineNumber(expectedPoLineNumber);
            
            // Assert
            assertThat(dto.getReleaseNumber()).isEqualTo(expectedReleaseNumber);
            assertThat(dto.getPoLineNumber()).isEqualTo(expectedPoLineNumber);
        }

        @Test
        @DisplayName("should maintain existing siteCode functionality")
        void shouldMaintainExistingSiteCodeFunctionality() {
            // Arrange
            String expectedSiteCode = "SITE001";
            
            // Act
            dto.setSiteCode(expectedSiteCode);
            
            // Assert
            assertThat(dto.getSiteCode()).isEqualTo(expectedSiteCode);
        }
    }

    @Nested
    @DisplayName("Validation Tests")
    class ValidationTests {

        @Test
        @DisplayName("should pass validation when business unit is provided")
        void shouldPassValidationWhenBusinessUnitProvided() {
            // Arrange
            dto.setBusinessUnit("TEST_BU");
            
            // Act & Assert
            assertDoesNotThrow(() -> {
                boolean isValid = dto.validate();
                assertThat(isValid).isTrue();
            });
        }

        @Test
        @DisplayName("should fail validation when business unit is null")
        void shouldFailValidationWhenBusinessUnitIsNull() {
            // Arrange
            dto.setBusinessUnit(null);
            
            // Act & Assert
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                dto.validate();
            });
            
            assertThat(exception.getMessage()).contains("Find Form PO List request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : null");
        }

        @Test
        @DisplayName("should include business unit value in validation error message")
        void shouldIncludeBusinessUnitValueInValidationErrorMessage() {
            // Arrange
            dto.setBusinessUnit(null);
            
            // Act & Assert
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                dto.validate();
            });
            
            assertThat(exception.getMessage()).contains("Business Unit : null");
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should handle complete pagination request setup")
        void shouldHandleCompletePaginationRequestSetup() {
            // Arrange
            Map<String, String> loadOptions = new HashMap<>();
            loadOptions.put("take", "20");
            loadOptions.put("skip", "40");
            loadOptions.put("sort", "[{\"selector\":\"poNumber\",\"desc\":false}]");
            loadOptions.put("filter", "[\"partNumber\",\"startswith\",\"ABC\"]");
            
            // Act
            dto.setBusinessUnit("TEST_BU");
            dto.setPoNumber("PO%");
            dto.setPartNumber("ABC%");
            dto.setSkipRows(40L);
            dto.setTakeRows(20L);
            dto.setRequireTotalCount(true);
            dto.setExportingData(false);
            dto.setLoadOptions(loadOptions);
            
            // Assert
            assertDoesNotThrow(() -> {
                boolean isValid = dto.validate();
                assertThat(isValid).isTrue();
            });
            
            assertThat(dto.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(dto.getPoNumber()).isEqualTo("PO%");
            assertThat(dto.getPartNumber()).isEqualTo("ABC%");
            assertThat(dto.getSkipRows()).isEqualTo(40L);
            assertThat(dto.getTakeRows()).isEqualTo(20L);
            assertThat(dto.getRequireTotalCount()).isTrue();
            assertThat(dto.getExportingData()).isFalse();
            assertThat(dto.getLoadOptions()).isEqualTo(loadOptions);
        }

        @Test
        @DisplayName("should handle data export scenario")
        void shouldHandleDataExportScenario() {
            // Arrange & Act
            dto.setBusinessUnit("EXPORT_BU");
            dto.setExportingData(true);
            dto.setRequireTotalCount(false);
            
            // Assert
            assertDoesNotThrow(() -> {
                boolean isValid = dto.validate();
                assertThat(isValid).isTrue();
            });
            
            assertThat(dto.getExportingData()).isTrue();
            assertThat(dto.getRequireTotalCount()).isFalse();
        }

        @Test
        @DisplayName("should maintain backward compatibility with existing functionality")
        void shouldMaintainBackwardCompatibilityWithExistingFunctionality() {
            // Arrange & Act - Set all original properties
            dto.setBusinessUnit("COMPAT_BU");
            dto.setPoNumber("PO001");
            dto.setReleaseNumber(1L);
            dto.setPoLineNumber(1L);
            dto.setPartNumber("PART001");
            dto.setSupplier("SUPP001");
            dto.setPartGroup("GROUP001");
            dto.setCommodityCode("COMM001");
            dto.setRouteCode("ROUTE001");
            dto.setSiteCode("SITE001");
            
            // Assert - All original functionality should work
            assertDoesNotThrow(() -> {
                boolean isValid = dto.validate();
                assertThat(isValid).isTrue();
            });
            
            assertThat(dto.getBusinessUnit()).isEqualTo("COMPAT_BU");
            assertThat(dto.getPoNumber()).isEqualTo("PO001");
            assertThat(dto.getReleaseNumber()).isEqualTo(1L);
            assertThat(dto.getPoLineNumber()).isEqualTo(1L);
            assertThat(dto.getPartNumber()).isEqualTo("PART001");
            assertThat(dto.getSupplier()).isEqualTo("SUPP001");
            assertThat(dto.getPartGroup()).isEqualTo("GROUP001");
            assertThat(dto.getCommodityCode()).isEqualTo("COMM001");
            assertThat(dto.getRouteCode()).isEqualTo("ROUTE001");
            assertThat(dto.getSiteCode()).isEqualTo("SITE001");
        }
    }
}