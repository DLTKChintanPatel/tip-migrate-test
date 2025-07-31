package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqaservices.test.BaseServiceTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.sql.Clob;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for GSetupDTO DM Viewer grid configuration functionality.
 * Tests the new CLOB handling methods added in PR 148256 for DM Viewer grid settings.
 * 
 * Focuses specifically on the dmViewerGridConfigString field and related CLOB handling
 * that was added to support grid configuration transfer between domain and DTO objects.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("GSetupDTO DM Viewer Grid Configuration Tests")
class GSetupDTODmViewerGridConfigTest extends BaseServiceTest {

    private GSetupDTO gSetupDTO;
    private String sampleGridConfigJson;

    @BeforeEach
    void setUp() {
        gSetupDTO = new GSetupDTO();
        sampleGridConfigJson = "{\"columns\":[{\"field\":\"documentName\",\"width\":200,\"visible\":true}]}";
    }

    @Nested
    @DisplayName("DM Viewer Grid Config String Field Tests")
    class DmViewerGridConfigStringFieldTests {

        @Test
        @DisplayName("should set and get dmViewerGridConfigString")
        void shouldSetAndGetDmViewerGridConfigString() throws Exception {
            // Act
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert
            assertEquals(sampleGridConfigJson, gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle null dmViewerGridConfigString")
        void shouldHandleNullDmViewerGridConfigString() throws Exception {
            // Act
            gSetupDTO.setDmViewerGridConfigString(null);
            
            // Assert
            assertNull(gSetupDTO.getDmViewerGridConfigString());
            assertNull(gSetupDTO.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle empty dmViewerGridConfigString")
        void shouldHandleEmptyDmViewerGridConfigString() throws Exception {
            // Act
            gSetupDTO.setDmViewerGridConfigString("");
            
            // Assert
            assertEquals("", gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should convert string to CLOB when setting dmViewerGridConfigString")
        void shouldConvertStringToClobWhenSettingDmViewerGridConfigString() throws Exception {
            // Act
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert
            assertNotNull(gSetupDTO.getDmViewerGridConfig());
            assertTrue(gSetupDTO.getDmViewerGridConfig() instanceof Clob);
        }
    }

    @Nested
    @DisplayName("DM Viewer Grid Config CLOB Field Tests")
    class DmViewerGridConfigClobFieldTests {

        @Test
        @DisplayName("should set and get dmViewerGridConfig CLOB")
        void shouldSetAndGetDmViewerGridConfigClob() throws Exception {
            // Arrange - First set via string to create a valid CLOB
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            Clob originalClob = gSetupDTO.getDmViewerGridConfig();
            
            // Act - Set the CLOB directly on a new DTO
            GSetupDTO anotherDTO = new GSetupDTO();
            anotherDTO.setDmViewerGridConfig(originalClob);
            
            // Assert
            assertNotNull(anotherDTO.getDmViewerGridConfig());
            assertEquals(sampleGridConfigJson, anotherDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle null dmViewerGridConfig CLOB")
        void shouldHandleNullDmViewerGridConfigClob() throws Exception {
            // Act
            gSetupDTO.setDmViewerGridConfig(null);
            
            // Assert
            assertNull(gSetupDTO.getDmViewerGridConfig());
            assertEquals("", gSetupDTO.getDmViewerGridConfigString()); // clobToString returns empty string for null
        }

        @Test
        @DisplayName("should convert CLOB to string when setting dmViewerGridConfig")
        void shouldConvertClobToStringWhenSettingDmViewerGridConfig() throws Exception {
            // Arrange - Create a CLOB via string setter first
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            Clob testClob = gSetupDTO.getDmViewerGridConfig();
            
            // Act - Set via CLOB on a new DTO instance
            GSetupDTO newDTO = new GSetupDTO();
            newDTO.setDmViewerGridConfig(testClob);
            
            // Assert
            assertEquals(sampleGridConfigJson, newDTO.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("DTO-Specific Functionality Tests")
    class DTOSpecificFunctionalityTests {

        @Test
        @DisplayName("should support data transfer from domain to DTO")
        void shouldSupportDataTransferFromDomainToDTO() throws Exception {
            // This test simulates BeanUtils.copyProperties scenario
            // where domain object properties are copied to DTO
            
            // Arrange - Simulate domain object with grid config
            String domainGridConfig = "{\"pageSize\":50,\"sortOrder\":[{\"field\":\"name\",\"direction\":\"asc\"}]}";
            
            // Act - Set properties as if copied from domain object
            gSetupDTO.setCompanyName("Domain Company");
            gSetupDTO.setDmViewerGridConfigString(domainGridConfig);
            
            // Assert
            assertEquals("Domain Company", gSetupDTO.getCompanyName());
            assertEquals(domainGridConfig, gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should maintain consistency with other DTO fields")
        void shouldMaintainConsistencyWithOtherDTOFields() throws Exception {
            // Act - Set multiple DTO fields including grid config
            gSetupDTO.setCompanyId("DTO123");
            gSetupDTO.setCompanyName("DTO Test Company");
            gSetupDTO.setMenuHeading("DTO Menu");
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert - All fields should be preserved
            assertEquals("DTO123", gSetupDTO.getCompanyId());
            assertEquals("DTO Test Company", gSetupDTO.getCompanyName());
            assertEquals("DTO Menu", gSetupDTO.getMenuHeading());
            assertEquals(sampleGridConfigJson, gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should be suitable for JSON serialization")
        void shouldBeSuitableForJsonSerialization() throws Exception {
            // Arrange - Set up DTO for JSON serialization
            gSetupDTO.setCompanyName("JSON Test Company");
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            
            // Assert - Verify string representation is available for JSON
            assertNotNull(gSetupDTO.getDmViewerGridConfigString());
            assertEquals(sampleGridConfigJson, gSetupDTO.getDmViewerGridConfigString());
            
            // CLOB field should also be available but might be ignored by JSON serializer
            assertNotNull(gSetupDTO.getDmViewerGridConfig());
        }

        @Test
        @DisplayName("should handle DTO initialization with default values")
        void shouldHandleDTOInitializationWithDefaultValues() {
            // Arrange - Fresh DTO instance
            GSetupDTO freshDTO = new GSetupDTO();
            
            // Assert - Grid config fields should be null by default
            assertNull(freshDTO.getDmViewerGridConfig());
            assertNull(freshDTO.getDmViewerGridConfigString());
        }
    }

    @Nested
    @DisplayName("String and CLOB Consistency Tests")
    class StringAndClobConsistencyTests {

        @Test
        @DisplayName("should maintain consistency between string and CLOB in DTO")
        void shouldMaintainConsistencyBetweenStringAndClobInDTO() throws Exception {
            // Act - Set via string
            gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            String stringValue1 = gSetupDTO.getDmViewerGridConfigString();
            Clob clobValue = gSetupDTO.getDmViewerGridConfig();
            
            // Create new DTO and set via CLOB
            GSetupDTO anotherDTO = new GSetupDTO();
            anotherDTO.setDmViewerGridConfig(clobValue);
            String stringValue2 = anotherDTO.getDmViewerGridConfigString();
            
            // Assert
            assertEquals(stringValue1, stringValue2);
            assertEquals(sampleGridConfigJson, stringValue1);
            assertEquals(sampleGridConfigJson, stringValue2);
        }

        @Test
        @DisplayName("should handle round trip conversion in DTO context")
        void shouldHandleRoundTripConversionInDTOContext() throws Exception {
            // Arrange
            String originalJson = "{\"filters\":{\"status\":\"active\"},\"groupBy\":\"category\"}";
            
            // Act - String -> CLOB -> String within DTO context
            gSetupDTO.setDmViewerGridConfigString(originalJson);
            Clob intermediateClob = gSetupDTO.getDmViewerGridConfig();
            
            GSetupDTO roundTripDTO = new GSetupDTO();
            roundTripDTO.setDmViewerGridConfig(intermediateClob);
            String finalString = roundTripDTO.getDmViewerGridConfigString();
            
            // Assert
            assertEquals(originalJson, finalString);
        }
    }

    @Nested
    @DisplayName("Real-world Usage Scenarios")
    class RealWorldUsageScenariosTests {

        @Test
        @DisplayName("should support controller response scenario")
        void shouldSupportControllerResponseScenario() throws Exception {
            // This test simulates how the DTO would be used in the controller response
            
            // Arrange - Set up DTO as it would be returned by service
            gSetupDTO.setCompanyName("Response Company");
            gSetupDTO.setMenuHeading("Response Menu");
            String responseGridConfig = """
                {
                  "columns": [
                    {"field": "documentName", "width": 250, "visible": true},
                    {"field": "fileType", "width": 80, "visible": true}
                  ],
                  "pageSize": 25
                }
                """;
            gSetupDTO.setDmViewerGridConfigString(responseGridConfig);
            
            // Assert - DTO should be ready for JSON serialization
            assertEquals("Response Company", gSetupDTO.getCompanyName());
            assertEquals(responseGridConfig, gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle service layer data transformation")
        void shouldHandleServiceLayerDataTransformation() throws Exception {
            // This test simulates BeanUtils.copyProperties from GSetup to GSetupDTO
            
            // Arrange - Simulate copying from domain object
            gSetupDTO.setGsetupSn(123L);
            gSetupDTO.setCompanyId("SVC001");
            gSetupDTO.setCompanyName("Service Test Company");
            gSetupDTO.setDbType("PostgreSQL");
            gSetupDTO.setDmViewerGridConfigString("{\"theme\":\"dark\",\"density\":\"compact\"}");
            
            // Assert - All properties should be properly set
            assertEquals(123L, gSetupDTO.getGsetupSn());
            assertEquals("SVC001", gSetupDTO.getCompanyId());
            assertEquals("Service Test Company", gSetupDTO.getCompanyName());
            assertEquals("PostgreSQL", gSetupDTO.getDbType());
            assertEquals("{\"theme\":\"dark\",\"density\":\"compact\"}", gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle large grid configuration for enterprise usage")
        void shouldHandleLargeGridConfigurationForEnterpriseUsage() throws Exception {
            // Arrange - Large enterprise grid configuration
            StringBuilder enterpriseConfig = new StringBuilder("{\"columns\":[");
            for (int i = 0; i < 30; i++) {
                if (i > 0) enterpriseConfig.append(",");
                enterpriseConfig.append("{\"field\":\"column").append(i)
                                .append("\",\"width\":").append(120 + (i * 5))
                                .append(",\"visible\":").append(i % 3 != 0)
                                .append(",\"sortable\":true,\"filterable\":true}");
            }
            enterpriseConfig.append("],\"userPreferences\":{\"autoSave\":true,\"theme\":\"corporate\"}}");
            
            // Act
            gSetupDTO.setDmViewerGridConfigString(enterpriseConfig.toString());
            
            // Assert
            assertEquals(enterpriseConfig.toString(), gSetupDTO.getDmViewerGridConfigString());
            assertNotNull(gSetupDTO.getDmViewerGridConfig());
        }
    }

    @Nested
    @DisplayName("Error Handling and Edge Cases")
    class ErrorHandlingAndEdgeCasesTests {

        @Test
        @DisplayName("should handle exception scenarios gracefully in DTO context")
        void shouldHandleExceptionScenariosGracefullyInDTOContext() {
            // This test verifies that the DTO methods properly declare exceptions
            // and handle them according to the same pattern as the domain object
            
            // Act & Assert - Verify method signatures allow exceptions
            assertDoesNotThrow(() -> {
                gSetupDTO.setDmViewerGridConfigString(sampleGridConfigJson);
            });
        }

        @Test
        @DisplayName("should handle multiple successive updates in DTO")
        void shouldHandleMultipleSuccessiveUpdatesInDTO() throws Exception {
            // Arrange
            String config1 = "{\"mode\":\"grid\"}";
            String config2 = "{\"mode\":\"list\"}";
            String config3 = "{\"mode\":\"tree\"}";
            
            // Act & Assert - Multiple updates
            gSetupDTO.setDmViewerGridConfigString(config1);
            assertEquals(config1, gSetupDTO.getDmViewerGridConfigString());
            
            gSetupDTO.setDmViewerGridConfigString(config2);
            assertEquals(config2, gSetupDTO.getDmViewerGridConfigString());
            
            gSetupDTO.setDmViewerGridConfigString(config3);
            assertEquals(config3, gSetupDTO.getDmViewerGridConfigString());
        }

        @Test
        @DisplayName("should handle special characters in DTO grid configuration")
        void shouldHandleSpecialCharactersInDTOGridConfiguration() throws Exception {
            // Arrange
            String configWithSpecialChars = "{\"title\":\"Gestión de Documentos\",\"description\":\"Configuración con caracteres especiales: àáâãäåæçèéêëìíîïñòóôõö\"}";
            
            // Act
            gSetupDTO.setDmViewerGridConfigString(configWithSpecialChars);
            
            // Assert
            assertEquals(configWithSpecialChars, gSetupDTO.getDmViewerGridConfigString());
        }
    }
}