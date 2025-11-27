package com.tiptech.tipqaservices.dto;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

@DisplayName("AuditTrailRequestDTO Tests")
class AuditTrailRequestDTOTest {

    private AuditTrailRequestDTO auditTrailRequestDTO;

    @BeforeEach
    void setUp() {
        auditTrailRequestDTO = new AuditTrailRequestDTO();
    }

    @Nested
    @DisplayName("Constructor and Basic Properties")
    class ConstructorAndBasicProperties {

        @Test
        @DisplayName("should create instance with default values")
        void shouldCreateInstanceWithDefaultValues() {
            // When
            AuditTrailRequestDTO dto = new AuditTrailRequestDTO();

            // Then
            assertNotNull(dto);
            assertNull(dto.getBusinessUnit());
            assertNull(dto.getModuleParam());
            assertNull(dto.getModuleName());
        }
    }

    @Nested
    @DisplayName("Business Unit Tests")
    class BusinessUnitTests {

        @Test
        @DisplayName("should set and get business unit")
        void shouldSetAndGetBusinessUnit() {
            // Given
            String businessUnit = "TEST_BU";

            // When
            auditTrailRequestDTO.setBusinessUnit(businessUnit);

            // Then
            assertEquals(businessUnit, auditTrailRequestDTO.getBusinessUnit());
        }

        @Test
        @DisplayName("should handle null business unit")
        void shouldHandleNullBusinessUnit() {
            // When
            auditTrailRequestDTO.setBusinessUnit(null);

            // Then
            assertNull(auditTrailRequestDTO.getBusinessUnit());
        }

        @Test
        @DisplayName("should handle empty business unit")
        void shouldHandleEmptyBusinessUnit() {
            // Given
            String businessUnit = "";

            // When
            auditTrailRequestDTO.setBusinessUnit(businessUnit);

            // Then
            assertEquals("", auditTrailRequestDTO.getBusinessUnit());
        }

        @Test
        @DisplayName("should handle whitespace business unit")
        void shouldHandleWhitespaceBusinessUnit() {
            // Given
            String businessUnit = "   ";

            // When
            auditTrailRequestDTO.setBusinessUnit(businessUnit);

            // Then
            assertEquals("   ", auditTrailRequestDTO.getBusinessUnit());
        }
    }

    @Nested
    @DisplayName("Module Parameter Tests")
    class ModuleParameterTests {

        @Test
        @DisplayName("should set and get module parameter")
        void shouldSetAndGetModuleParameter() {
            // Given
            String moduleParam = "123456";

            // When
            auditTrailRequestDTO.setModuleParam(moduleParam);

            // Then
            assertEquals(moduleParam, auditTrailRequestDTO.getModuleParam());
        }

        @Test
        @DisplayName("should handle work order module parameter")
        void shouldHandleWorkOrderModuleParameter() {
            // Given
            String moduleParam = "WO123456";

            // When
            auditTrailRequestDTO.setModuleParam(moduleParam);

            // Then
            assertEquals(moduleParam, auditTrailRequestDTO.getModuleParam());
        }

        @Test
        @DisplayName("should handle JSON module parameter for operation steps")
        void shouldHandleJSONModuleParameterForOperationSteps() {
            // Given
            String moduleParam = "{\"workOrder\":\"WO123456\",\"businessUnit\":\"TEST_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"}]}";

            // When
            auditTrailRequestDTO.setModuleParam(moduleParam);

            // Then
            assertEquals(moduleParam, auditTrailRequestDTO.getModuleParam());
        }

        @Test
        @DisplayName("should handle null module parameter")
        void shouldHandleNullModuleParameter() {
            // When
            auditTrailRequestDTO.setModuleParam(null);

            // Then
            assertNull(auditTrailRequestDTO.getModuleParam());
        }

        @Test
        @DisplayName("should handle empty module parameter")
        void shouldHandleEmptyModuleParameter() {
            // Given
            String moduleParam = "";

            // When
            auditTrailRequestDTO.setModuleParam(moduleParam);

            // Then
            assertEquals("", auditTrailRequestDTO.getModuleParam());
        }
    }

    @Nested
    @DisplayName("Module Name Tests")
    class ModuleNameTests {

        @Test
        @DisplayName("should set and get module name")
        void shouldSetAndGetModuleName() {
            // Given
            String moduleName = "G";

            // When
            auditTrailRequestDTO.setModuleName(moduleName);

            // Then
            assertEquals(moduleName, auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle work order module name")
        void shouldHandleWorkOrderModuleName() {
            // Given
            String moduleName = "G";

            // When
            auditTrailRequestDTO.setModuleName(moduleName);

            // Then
            assertEquals(moduleName, auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle operation steps module name")
        void shouldHandleOperationStepsModuleName() {
            // Given
            String moduleName = "WO_OP";

            // When
            auditTrailRequestDTO.setModuleName(moduleName);

            // Then
            assertEquals(moduleName, auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle other module names")
        void shouldHandleOtherModuleNames() {
            // Given
            String[] moduleNames = {"CA", "NC", "CH", "AM", "RI", "IP", "FAI", "RI_FAI", "DM", "GT_MASTER", "GT_CAL_RESULT", "TCM", "IM", "APQ", "RSK", "FME", "CM"};

            for (String moduleName : moduleNames) {
                // When
                auditTrailRequestDTO.setModuleName(moduleName);

                // Then
                assertEquals(moduleName, auditTrailRequestDTO.getModuleName());
            }
        }

        @Test
        @DisplayName("should handle null module name")
        void shouldHandleNullModuleName() {
            // When
            auditTrailRequestDTO.setModuleName(null);

            // Then
            assertNull(auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle empty module name")
        void shouldHandleEmptyModuleName() {
            // Given
            String moduleName = "";

            // When
            auditTrailRequestDTO.setModuleName(moduleName);

            // Then
            assertEquals("", auditTrailRequestDTO.getModuleName());
        }
    }

    @Nested
    @DisplayName("Validation Tests")
    class ValidationTests {

        @Test
        @DisplayName("should return true for valid request")
        void shouldReturnTrueForValidRequest() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("TEST_BU");
            auditTrailRequestDTO.setModuleParam("123456");
            auditTrailRequestDTO.setModuleName("G");

            // When
            boolean result = auditTrailRequestDTO.validate();

            // Then
            assertTrue(result);
        }

        @Test
        @DisplayName("should throw exception for null business unit")
        void shouldThrowExceptionForNullBusinessUnit() {
            // Given
            auditTrailRequestDTO.setBusinessUnit(null);
            auditTrailRequestDTO.setModuleParam("123456");
            auditTrailRequestDTO.setModuleName("G");

            // When & Then
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                auditTrailRequestDTO.validate();
            });

            assertThat(exception.getMessage()).contains("CA request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : null");
            assertThat(exception.getMessage()).contains("Module Sn : 123456");
        }

        @Test
        @DisplayName("should throw exception for empty business unit")
        void shouldThrowExceptionForEmptyBusinessUnit() {
            // Given
            auditTrailRequestDTO.setBusinessUnit("");
            auditTrailRequestDTO.setModuleParam("123456");
            auditTrailRequestDTO.setModuleName("G");

            // When & Then
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                auditTrailRequestDTO.validate();
            });

            assertThat(exception.getMessage()).contains("CA request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : ");
            assertThat(exception.getMessage()).contains("Module Sn : 123456");
        }

        @Test
        @DisplayName("should throw exception for null module parameter")
        void shouldThrowExceptionForNullModuleParameter() {
            // Given
            auditTrailRequestDTO.setBusinessUnit("TEST_BU");
            auditTrailRequestDTO.setModuleParam(null);
            auditTrailRequestDTO.setModuleName("G");

            // When & Then
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                auditTrailRequestDTO.validate();
            });

            assertThat(exception.getMessage()).contains("CA request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : TEST_BU");
            assertThat(exception.getMessage()).contains("Module Sn : null");
        }

        @Test
        @DisplayName("should throw exception for empty module parameter")
        void shouldThrowExceptionForEmptyModuleParameter() {
            // Given
            auditTrailRequestDTO.setBusinessUnit("TEST_BU");
            auditTrailRequestDTO.setModuleParam("");
            auditTrailRequestDTO.setModuleName("G");

            // When & Then
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                auditTrailRequestDTO.validate();
            });

            assertThat(exception.getMessage()).contains("CA request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : TEST_BU");
            assertThat(exception.getMessage()).contains("Module Sn : ");
        }

        @Test
        @DisplayName("should throw exception for both null business unit and module parameter")
        void shouldThrowExceptionForBothNullBusinessUnitAndModuleParameter() {
            // Given
            auditTrailRequestDTO.setBusinessUnit(null);
            auditTrailRequestDTO.setModuleParam(null);
            auditTrailRequestDTO.setModuleName("G");

            // When & Then
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                auditTrailRequestDTO.validate();
            });

            assertThat(exception.getMessage()).contains("CA request expects a value for the following");
            assertThat(exception.getMessage()).contains("Business Unit : null");
            assertThat(exception.getMessage()).contains("Module Sn : null");
        }

        @Test
        @DisplayName("should allow null module name during validation")
        void shouldAllowNullModuleNameDuringValidation() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("TEST_BU");
            auditTrailRequestDTO.setModuleParam("123456");
            auditTrailRequestDTO.setModuleName(null);

            // When
            boolean result = auditTrailRequestDTO.validate();

            // Then
            assertTrue(result);
        }

        @Test
        @DisplayName("should allow empty module name during validation")
        void shouldAllowEmptyModuleNameDuringValidation() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("TEST_BU");
            auditTrailRequestDTO.setModuleParam("123456");
            auditTrailRequestDTO.setModuleName("");

            // When
            boolean result = auditTrailRequestDTO.validate();

            // Then
            assertTrue(result);
        }

        @Test
        @DisplayName("should validate work order audit trail request")
        void shouldValidateWorkOrderAuditTrailRequest() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("PROD_BU");
            auditTrailRequestDTO.setModuleParam("WO789012");
            auditTrailRequestDTO.setModuleName("G");

            // When
            boolean result = auditTrailRequestDTO.validate();

            // Then
            assertTrue(result);
        }

        @Test
        @DisplayName("should validate operation steps audit trail request")
        void shouldValidateOperationStepsAuditTrailRequest() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("PROD_BU");
            auditTrailRequestDTO.setModuleParam("{\"workOrder\":\"WO789012\",\"businessUnit\":\"PROD_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"}]}");
            auditTrailRequestDTO.setModuleName("WO_OP");

            // When
            boolean result = auditTrailRequestDTO.validate();

            // Then
            assertTrue(result);
        }

        @Test
        @DisplayName("should accept whitespace values as valid")
        void shouldAcceptWhitespaceValuesAsValid() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("   ");
            auditTrailRequestDTO.setModuleParam("   ");
            auditTrailRequestDTO.setModuleName("G");

            // When & Then - should not throw exception since StringHelper.isNullorEmpty() treats whitespace as non-empty
            boolean result = auditTrailRequestDTO.validate();
            
            assertThat(result).isTrue();
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("should handle complete audit trail request lifecycle")
        void shouldHandleCompleteAuditTrailRequestLifecycle() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("INTEGRATION_BU");
            auditTrailRequestDTO.setModuleParam("WO999999");
            auditTrailRequestDTO.setModuleName("G");

            // When
            boolean validationResult = auditTrailRequestDTO.validate();

            // Then
            assertTrue(validationResult);
            assertEquals("INTEGRATION_BU", auditTrailRequestDTO.getBusinessUnit());
            assertEquals("WO999999", auditTrailRequestDTO.getModuleParam());
            assertEquals("G", auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle operation steps request with complex JSON")
        void shouldHandleOperationStepsRequestWithComplexJSON() throws Exception {
            // Given
            String complexJson = "{\"workOrder\":\"WO999999\",\"businessUnit\":\"INTEGRATION_BU\",\"stepOrderParam\":[{\"stepOrder\":\"1\",\"stepOrderSub\":\"1\"},{\"stepOrder\":\"2\",\"stepOrderSub\":\"1\"},{\"stepOrder\":\"3\",\"stepOrderSub\":\"2\"}]}";
            auditTrailRequestDTO.setBusinessUnit("INTEGRATION_BU");
            auditTrailRequestDTO.setModuleParam(complexJson);
            auditTrailRequestDTO.setModuleName("WO_OP");

            // When
            boolean validationResult = auditTrailRequestDTO.validate();

            // Then
            assertTrue(validationResult);
            assertEquals("INTEGRATION_BU", auditTrailRequestDTO.getBusinessUnit());
            assertEquals(complexJson, auditTrailRequestDTO.getModuleParam());
            assertEquals("WO_OP", auditTrailRequestDTO.getModuleName());
        }

        @Test
        @DisplayName("should handle item master audit trail request")
        void shouldHandleItemMasterAuditTrailRequest() throws Exception {
            // Given
            auditTrailRequestDTO.setBusinessUnit("ITEM_BU");
            auditTrailRequestDTO.setModuleParam("PN123456");
            auditTrailRequestDTO.setModuleName("IM");

            // When
            boolean validationResult = auditTrailRequestDTO.validate();

            // Then
            assertTrue(validationResult);
            assertEquals("ITEM_BU", auditTrailRequestDTO.getBusinessUnit());
            assertEquals("PN123456", auditTrailRequestDTO.getModuleParam());
            assertEquals("IM", auditTrailRequestDTO.getModuleName());
        }
    }
}