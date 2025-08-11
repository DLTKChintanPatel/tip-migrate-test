package com.tiptech.tipqadatamodel.enums;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;

@DisplayName("PoNumberFindFormColumns Enum Tests")
class PoNumberFindFormColumnsTest {

    @Nested
    @DisplayName("Enum Value Tests")
    class EnumValueTests {

        @Test
        @DisplayName("should have correct number of enum values")
        void shouldHaveCorrectNumberOfEnumValues() {
            // Act
            PoNumberFindFormColumns[] values = PoNumberFindFormColumns.values();
            
            // Assert
            assertThat(values).hasSize(11);
        }

        @Test
        @DisplayName("should contain all expected enum values")
        void shouldContainAllExpectedEnumValues() {
            // Act & Assert
            assertThat(PoNumberFindFormColumns.valueOf("poNumber")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("releaseNum")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("poLine")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("partNumber")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("supplier")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("routeCode")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("businessUnit")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("commodity")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("partGroup")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("siteCode")).isNotNull();
            assertThat(PoNumberFindFormColumns.valueOf("partRevision")).isNotNull();
        }

        @Test
        @DisplayName("should throw IllegalArgumentException for invalid enum value")
        void shouldThrowExceptionForInvalidEnumValue() {
            // Act & Assert
            assertThrows(IllegalArgumentException.class, () -> {
                PoNumberFindFormColumns.valueOf("invalidColumn");
            });
        }
    }

    @Nested
    @DisplayName("Column Mapping Tests")
    class ColumnMappingTests {

        @Test
        @DisplayName("should return correct mapping for poNumber")
        void shouldReturnCorrectMappingForPoNumber() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.poNumber.getPoLineItemColumnIndicator();
            
            // Assert
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
            assertThat(mapping.get("columnName1")).isEqualTo("PO_NUMBER");
        }

        @Test
        @DisplayName("should return correct mapping for releaseNum")
        void shouldReturnCorrectMappingForReleaseNum() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.releaseNum.getPoLineItemColumnIndicator();
            
            // Assert
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
            assertThat(mapping.get("columnName1")).isEqualTo("RELEASE_NUM");
        }

        @Test
        @DisplayName("should return correct mapping for commodity from G_ITEM_MASTER table")
        void shouldReturnCorrectMappingForCommodity() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.commodity.getPoLineItemColumnIndicator();
            
            // Assert
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_ITEM_MASTER");
            assertThat(mapping.get("columnName1")).isEqualTo("COMM_REF_NUM");
        }

        @Test
        @DisplayName("should return correct mapping for partGroup from G_ITEM_MASTER table")
        void shouldReturnCorrectMappingForPartGroup() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.partGroup.getPoLineItemColumnIndicator();
            
            // Assert
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_ITEM_MASTER");
            assertThat(mapping.get("columnName1")).isEqualTo("PART_GROUP");
        }

        @Test
        @DisplayName("should return correct mapping for all RI_PO_LINE_ITEM columns")
        void shouldReturnCorrectMappingForAllRiPoLineItemColumns() {
            // Arrange
            String[] riPoLineItemColumns = {"poNumber", "releaseNum", "poLine", "partNumber", 
                                          "supplier", "routeCode", "businessUnit", "siteCode", "partRevision"};
            
            // Act & Assert
            for (String columnName : riPoLineItemColumns) {
                PoNumberFindFormColumns column = PoNumberFindFormColumns.valueOf(columnName);
                Map<String, String> mapping = column.getPoLineItemColumnIndicator();
                
                assertThat(mapping.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
                assertThat(mapping.get("columnName1")).isNotEmpty();
            }
        }

        @Test
        @DisplayName("should return correct mapping for all G_ITEM_MASTER columns")
        void shouldReturnCorrectMappingForAllGItemMasterColumns() {
            // Arrange
            String[] gItemMasterColumns = {"commodity", "partGroup"};
            
            // Act & Assert
            for (String columnName : gItemMasterColumns) {
                PoNumberFindFormColumns column = PoNumberFindFormColumns.valueOf(columnName);
                Map<String, String> mapping = column.getPoLineItemColumnIndicator();
                
                assertThat(mapping.get("dbName")).isEqualTo("G_ITEM_MASTER");
                assertThat(mapping.get("columnName1")).isNotEmpty();
            }
        }
    }

    @Nested
    @DisplayName("getMappedColumn Static Method Tests")
    class GetMappedColumnTests {

        @Test
        @DisplayName("should return correct mapping for valid column name case-insensitive")
        void shouldReturnCorrectMappingForValidColumnNameCaseInsensitive() {
            // Act
            Map<String, String> mapping1 = PoNumberFindFormColumns.getMappedColumn("poNumber");
            Map<String, String> mapping2 = PoNumberFindFormColumns.getMappedColumn("PONUMBER");
            Map<String, String> mapping3 = PoNumberFindFormColumns.getMappedColumn("PoNumber");
            
            // Assert
            assertThat(mapping1).isNotNull();
            assertThat(mapping1.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
            assertThat(mapping1.get("columnName1")).isEqualTo("PO_NUMBER");
            
            assertThat(mapping2).isNotNull();
            assertThat(mapping2.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
            assertThat(mapping2.get("columnName1")).isEqualTo("PO_NUMBER");
            
            assertThat(mapping3).isNotNull();
            assertThat(mapping3.get("dbName")).isEqualTo("RI_PO_LINE_ITEM");
            assertThat(mapping3.get("columnName1")).isEqualTo("PO_NUMBER");
        }

        @Test
        @DisplayName("should return null for invalid column name")
        void shouldReturnNullForInvalidColumnName() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.getMappedColumn("invalidColumn");
            
            // Assert
            assertThat(mapping).isNull();
        }

        @Test
        @DisplayName("should return null for null column name")
        void shouldReturnNullForNullColumnName() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.getMappedColumn(null);
            
            // Assert
            assertThat(mapping).isNull();
        }

        @Test
        @DisplayName("should return null for empty column name")
        void shouldReturnNullForEmptyColumnName() {
            // Act
            Map<String, String> mapping = PoNumberFindFormColumns.getMappedColumn("");
            
            // Assert
            assertThat(mapping).isNull();
        }

        @Test
        @DisplayName("should return correct mapping for all valid column names")
        void shouldReturnCorrectMappingForAllValidColumnNames() {
            // Arrange
            String[] validColumns = {"poNumber", "releaseNum", "poLine", "partNumber", "supplier", 
                                   "routeCode", "businessUnit", "commodity", "partGroup", "siteCode", "partRevision"};
            
            // Act & Assert
            for (String columnName : validColumns) {
                Map<String, String> mapping = PoNumberFindFormColumns.getMappedColumn(columnName);
                
                assertThat(mapping).isNotNull();
                assertThat(mapping.get("dbName")).isNotEmpty();
                assertThat(mapping.get("columnName1")).isNotEmpty();
            }
        }
    }

    @Nested
    @DisplayName("toMap Static Method Tests")
    class ToMapTests {

        @Test
        @DisplayName("should return map with all enum values")
        void shouldReturnMapWithAllEnumValues() {
            // Act
            Map<String, Map<String, String>> result = PoNumberFindFormColumns.toMap();
            
            // Assert
            assertThat(result).isNotNull();
            assertThat(result).hasSize(11);
        }

        @Test
        @DisplayName("should contain all expected keys in map")
        void shouldContainAllExpectedKeysInMap() {
            // Act
            Map<String, Map<String, String>> result = PoNumberFindFormColumns.toMap();
            
            // Assert
            assertThat(result).containsKeys(
                "poNumber", "releaseNum", "poLine", "partNumber", "supplier", 
                "routeCode", "businessUnit", "commodity", "partGroup", "siteCode", "partRevision"
            );
        }

        @Test
        @DisplayName("should have correct nested map structure")
        void shouldHaveCorrectNestedMapStructure() {
            // Act
            Map<String, Map<String, String>> result = PoNumberFindFormColumns.toMap();
            
            // Assert
            for (Map.Entry<String, Map<String, String>> entry : result.entrySet()) {
                Map<String, String> columnInfo = entry.getValue();
                
                assertThat(columnInfo).isNotNull();
                assertThat(columnInfo).containsKey("dbName");
                assertThat(columnInfo).containsKey("columnName1");
                assertThat(columnInfo.get("dbName")).isNotEmpty();
                assertThat(columnInfo.get("columnName1")).isNotEmpty();
            }
        }

        @Test
        @DisplayName("should return consistent results across multiple calls")
        void shouldReturnConsistentResultsAcrossMultipleCalls() {
            // Act
            Map<String, Map<String, String>> result1 = PoNumberFindFormColumns.toMap();
            Map<String, Map<String, String>> result2 = PoNumberFindFormColumns.toMap();
            
            // Assert
            assertThat(result1).isEqualTo(result2);
            assertThat(result1.size()).isEqualTo(result2.size());
            
            for (String key : result1.keySet()) {
                assertThat(result1.get(key)).isEqualTo(result2.get(key));
            }
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should work correctly with both getMappedColumn and toMap methods")
        void shouldWorkCorrectlyWithBothMethods() {
            // Arrange
            String testColumn = "poNumber";
            
            // Act
            Map<String, String> directMapping = PoNumberFindFormColumns.getMappedColumn(testColumn);
            Map<String, Map<String, String>> allMappings = PoNumberFindFormColumns.toMap();
            Map<String, String> mapBasedMapping = allMappings.get(testColumn);
            
            // Assert
            assertThat(directMapping).isEqualTo(mapBasedMapping);
        }

        @Test
        @DisplayName("should maintain consistency between enum values and static methods")
        void shouldMaintainConsistencyBetweenEnumValuesAndStaticMethods() {
            // Act
            PoNumberFindFormColumns[] enumValues = PoNumberFindFormColumns.values();
            Map<String, Map<String, String>> mappings = PoNumberFindFormColumns.toMap();
            
            // Assert
            assertThat(mappings.size()).isEqualTo(enumValues.length);
            
            for (PoNumberFindFormColumns enumValue : enumValues) {
                String enumName = enumValue.name();
                assertThat(mappings).containsKey(enumName);
                assertThat(mappings.get(enumName)).isEqualTo(enumValue.getPoLineItemColumnIndicator());
            }
        }
    }
}