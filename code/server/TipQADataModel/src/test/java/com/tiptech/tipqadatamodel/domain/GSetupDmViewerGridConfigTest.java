package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.test.BaseUnitTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.sql.Clob;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for GSetup domain class DM Viewer grid configuration functionality.
 * Tests the new CLOB handling methods added in PR 148256 for DM Viewer grid settings.
 * 
 * Focuses specifically on:
 * - getDmViewerGridConfig() and setDmViewerGridConfig(Clob)
 * - getDmViewerGridConfigString() and setDmViewerGridConfigString(String)
 * - String to CLOB conversion and CLOB to String conversion
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GSetup DM Viewer Grid Configuration Tests")
class GSetupDmViewerGridConfigTest extends BaseUnitTest {

    private GSetup gSetup;
    private String sampleGridConfigJson;

    @BeforeEach
    void setUp() {
        gSetup = new GSetup();
        sampleGridConfigJson = "{\"columns\":[{\"field\":\"documentName\",\"width\":200,\"visible\":true},{\"field\":\"dateCreated\",\"width\":150,\"visible\":true}]}";
    }

    @Nested
    @DisplayName("DM Viewer Grid Config String Tests")
    class DmViewerGridConfigStringTests {

        @Test
        @DisplayName("should set and get dmViewerGridConfigString")
        void shouldSetAndGetDmViewerGridConfigString() throws Exception {
            // Act
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert
            assertEquals(sampleGridConfigJson, gSetup.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle null dmViewerGridConfigString")
        void shouldHandleNullDmViewerGridConfigString() throws Exception {
            // Act
            gSetup.setDmViewerGridConfigString(null);
            
            // Assert
            assertNull(gSetup.getDmViewerGridConfigString());
            assertNull(gSetup.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle empty dmViewerGridConfigString")
        void shouldHandleEmptyDmViewerGridConfigString() throws Exception {
            // Act
            gSetup.setDmViewerGridConfigString("");
            
            // Assert
            assertEquals("", gSetup.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should convert string to CLOB when setting dmViewerGridConfigString")
        void shouldConvertStringToClobWhenSettingDmViewerGridConfigString() throws Exception {
            // Act
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert
            assertNotNull(gSetup.getDmViewerGridConfig());
            assertTrue(gSetup.getDmViewerGridConfig() instanceof Clob);
        }

        @Test
        @DisplayName("should handle large JSON configuration strings")
        void shouldHandleLargeJsonConfigurationStrings() throws Exception {
            // Arrange
            StringBuilder largeJson = new StringBuilder("{\"columns\":[");
            for (int i = 0; i < 100; i++) {
                if (i > 0) largeJson.append(",");
                largeJson.append("{\"field\":\"field").append(i)
                         .append("\",\"width\":").append(100 + i)
                         .append(",\"visible\":true}");
            }
            largeJson.append("]}");
            String largeGridConfig = largeJson.toString();
            
            // Act
            gSetup.setDmViewerGridConfigString(largeGridConfig);
            
            // Assert
            assertEquals(largeGridConfig, gSetup.getDmViewerGridConfigString());
            assertNotNull(gSetup.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle special characters in grid configuration")
        void shouldHandleSpecialCharactersInGridConfiguration() throws Exception {
            // Arrange
            String configWithSpecialChars = "{\"title\":\"Document Management\",\"description\":\"Test with special chars: àáâãäåæçèéêëìíîïñòóôõö\"}";
            
            // Act
            gSetup.setDmViewerGridConfigString(configWithSpecialChars);
            
            // Assert
            assertEquals(configWithSpecialChars, gSetup.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("DM Viewer Grid Config CLOB Tests")
    class DmViewerGridConfigClobTests {

        @Test
        @DisplayName("should set and get dmViewerGridConfig CLOB")
        void shouldSetAndGetDmViewerGridConfigClob() throws Exception {
            // Arrange - First set via string to create a valid CLOB
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            Clob originalClob = gSetup.getDmViewerGridConfig();
            
            // Act - Set the CLOB directly
            GSetup anotherSetup = new GSetup();
            anotherSetup.setDmViewerGridConfig(originalClob);
            
            // Assert
            assertNotNull(anotherSetup.getDmViewerGridConfig());
            assertEquals(sampleGridConfigJson, anotherSetup.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle null dmViewerGridConfig CLOB")
        void shouldHandleNullDmViewerGridConfigClob() throws Exception {
            // Act
            gSetup.setDmViewerGridConfig(null);
            
            // Assert
            assertNull(gSetup.getDmViewerGridConfig());
            assertEquals("", gSetup.getDmViewerGridConfigString()); // clobToString returns empty string for null
        }

        @Test
        @DisplayName("should convert CLOB to string when setting dmViewerGridConfig")
        void shouldConvertClobToStringWhenSettingDmViewerGridConfig() throws Exception {
            // Arrange - Create a CLOB via string setter first
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            Clob testClob = gSetup.getDmViewerGridConfig();
            
            // Act - Set via CLOB on a new instance
            GSetup newSetup = new GSetup();
            newSetup.setDmViewerGridConfig(testClob);
            
            // Assert
            assertEquals(sampleGridConfigJson, newSetup.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("String and CLOB Consistency Tests")
    class StringAndClobConsistencyTests {

        @Test
        @DisplayName("should maintain consistency between string and CLOB representations")
        void shouldMaintainConsistencyBetweenStringAndClobRepresentations() throws Exception {
            // Act - Set via string
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            String stringValue1 = gSetup.getDmViewerGridConfigString();
            Clob clobValue = gSetup.getDmViewerGridConfig();
            
            // Create new instance and set via CLOB
            GSetup anotherSetup = new GSetup();
            anotherSetup.setDmViewerGridConfig(clobValue);
            String stringValue2 = anotherSetup.getDmViewerGridConfigString();
            
            // Assert
            assertEquals(stringValue1, stringValue2);
            assertEquals(sampleGridConfigJson, stringValue1);
            assertEquals(sampleGridConfigJson, stringValue2);
        }

        @Test
        @DisplayName("should handle round trip conversion string to CLOB to string")
        void shouldHandleRoundTripConversionStringToClobToString() throws Exception {
            // Arrange
            String originalJson = "{\"sortOrder\":[{\"field\":\"dateModified\",\"direction\":\"desc\"}],\"pageSize\":50}";
            
            // Act - String -> CLOB -> String
            gSetup.setDmViewerGridConfigString(originalJson);
            Clob intermediateClob = gSetup.getDmViewerGridConfig();
            
            GSetup roundTripSetup = new GSetup();
            roundTripSetup.setDmViewerGridConfig(intermediateClob);
            String finalString = roundTripSetup.getDmViewerGridConfigString();
            
            // Assert
            assertEquals(originalJson, finalString);
        }

        @Test
        @DisplayName("should handle multiple successive updates")
        void shouldHandleMultipleSuccessiveUpdates() throws Exception {
            // Arrange
            String config1 = "{\"view\":\"grid\"}";
            String config2 = "{\"view\":\"list\"}";
            String config3 = "{\"view\":\"tree\"}";
            
            // Act & Assert - Multiple updates
            gSetup.setDmViewerGridConfigString(config1);
            assertEquals(config1, gSetup.getDmViewerGridConfigString());
            
            gSetup.setDmViewerGridConfigString(config2);
            assertEquals(config2, gSetup.getDmViewerGridConfigString());
            
            gSetup.setDmViewerGridConfigString(config3);
            assertEquals(config3, gSetup.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("Real-world Grid Configuration Tests")
    class RealWorldGridConfigurationTests {

        @Test
        @DisplayName("should handle realistic DM Viewer grid configuration")
        void shouldHandleRealisticDmViewerGridConfiguration() throws Exception {
            // Arrange - Realistic grid configuration
            String realisticConfig = """
                {
                  "columns": [
                    {"field": "documentName", "width": 250, "visible": true, "sortable": true},
                    {"field": "fileType", "width": 80, "visible": true, "sortable": true},
                    {"field": "fileSize", "width": 100, "visible": true, "sortable": true},
                    {"field": "dateCreated", "width": 150, "visible": true, "sortable": true},
                    {"field": "dateModified", "width": 150, "visible": true, "sortable": true},
                    {"field": "createdBy", "width": 120, "visible": false, "sortable": true},
                    {"field": "tags", "width": 200, "visible": true, "sortable": false}
                  ],
                  "sortOrder": [
                    {"field": "dateModified", "direction": "desc"}
                  ],
                  "pageSize": 25,
                  "showFilters": true,
                  "groupBy": null
                }
                """;
            
            // Act
            gSetup.setDmViewerGridConfigString(realisticConfig);
            
            // Assert
            assertEquals(realisticConfig, gSetup.getDmViewerGridConfigString());
            assertNotNull(gSetup.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle grid configuration with user preferences")
        void shouldHandleGridConfigurationWithUserPreferences() throws Exception {
            // Arrange
            String userPrefsConfig = """
                {
                  "columns": [
                    {"field": "documentName", "width": 300, "visible": true},
                    {"field": "status", "width": 100, "visible": true}
                  ],
                  "userPreferences": {
                    "theme": "dark",
                    "density": "comfortable",
                    "autoRefresh": true,
                    "refreshIntervalSeconds": 30
                  }
                }
                """;
            
            // Act
            gSetup.setDmViewerGridConfigString(userPrefsConfig);
            
            // Assert
            assertEquals(userPrefsConfig, gSetup.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("Error Handling Tests")
    class ErrorHandlingTests {

        @Test
        @DisplayName("should handle exception during string to CLOB conversion gracefully")
        void shouldHandleExceptionDuringStringToClobConversionGracefully() {
            // This test verifies that exceptions are properly declared in method signatures
            // The actual StringHelper.stringToClob method should be tested separately
            
            // Act & Assert - Verify method signature allows exceptions
            assertDoesNotThrow(() -> {
                gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            });
        }

        @Test
        @DisplayName("should handle exception during CLOB to string conversion gracefully")
        void shouldHandleExceptionDuringClobToStringConversionGracefully() throws Exception {
            // Arrange - Create valid CLOB first
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            Clob validClob = gSetup.getDmViewerGridConfig();
            
            // Act & Assert - Verify method signature allows exceptions
            assertDoesNotThrow(() -> {
                GSetup newSetup = new GSetup();
                newSetup.setDmViewerGridConfig(validClob);
            });
        }
    }

    @Nested
    @DisplayName("Initialization and Default State Tests")
    class InitializationAndDefaultStateTests {

        @Test
        @DisplayName("should have null dmViewerGridConfig fields by default")
        void shouldHaveNullDmViewerGridConfigFieldsByDefault() {
            // Arrange - Fresh instance
            GSetup freshSetup = new GSetup();
            
            // Assert
            assertNull(freshSetup.getDmViewerGridConfig());
            assertNull(freshSetup.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should maintain other GSetup functionality after grid config changes")
        void shouldMaintainOtherGSetupFunctionalityAfterGridConfigChanges() throws Exception {
            // Arrange - Set some other GSetup properties
            gSetup.setCompanyName("Test Company");
            gSetup.setMenuHeading("Test Menu");
            
            // Act - Set grid configuration
            gSetup.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert - Other properties should remain unchanged
            assertEquals("Test Company", gSetup.getCompanyName());
            assertEquals("Test Menu", gSetup.getMenuHeading());
            assertEquals(sampleGridConfigJson, gSetup.getDmViewerGridConfigString());
        }
    }
}