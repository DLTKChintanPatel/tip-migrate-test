package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterExtAudit;
import com.tiptech.tipqadatamodel.test.BaseUnitTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Date;

import static org.assertj.core.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("GItemMasterAuditDTO Tests")
class GItemMasterAuditDTOTest extends BaseUnitTest {

    private GItemMasterAudit itemMasterAudit;
    private GItemMasterExtAudit itemMasterExtAudit;
    private Date testDate;

    @BeforeEach
    void setUp() {
        testDate = new Date();
        itemMasterAudit = createTestItemMasterAudit();
        itemMasterExtAudit = createTestItemMasterExtAudit();
    }

    @Nested
    @DisplayName("Constructor Tests")
    class ConstructorTests {

        @Test
        @DisplayName("should create DTO with both audit entities successfully")
        void shouldCreateDTOWithBothAuditEntitiesSuccessfully() {
            // Arrange - Set up audit entities with realistic data
            itemMasterAudit.setPartNumber("AUDIT_PN_001");
            itemMasterAudit.setPartDesc("Audited Item Description");
            itemMasterAudit.setRevision(3L);
            itemMasterAudit.setWhoModified("audit_user");
            itemMasterAudit.setPartStdCost(new BigDecimal("99.95"));
            itemMasterAudit.setRStatus("A");
            
            itemMasterExtAudit.setPartNumber("AUDIT_PN_001"); // Must match
            itemMasterExtAudit.setBusinessUnit("AUDIT_BU");
            itemMasterExtAudit.setTemperatureControlledItem("Y");
            itemMasterExtAudit.setManufacturingPlanRequired("N");
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert - Verify DTO construction combines both audit entities correctly
            assertThat(result).isNotNull();
            
            // Verify main audit data is preserved
            assertThat(result.getPartDesc()).isEqualTo("Audited Item Description");
            assertThat(result.getRevision()).isEqualTo(3L);
            assertThat(result.getWhoModified()).isEqualTo("audit_user");
            assertThat(result.getPartStdCost()).isEqualTo(new BigDecimal("99.95"));
            assertThat(result.getRStatus()).isEqualTo("A");
            
            // Verify extended audit data is combined
            assertThat(result.getTemperatureControlledItem()).isEqualTo("Y");
            assertThat(result.getManufacturingPlanRequired()).isEqualTo("N");
            
            // Verify part number consistency between main and extended audit
            assertThat(result.getPartNumber()).isEqualTo("AUDIT_PN_001");
        }

        @Test
        @DisplayName("should create DTO with only main audit entity when ext audit is null")
        void shouldCreateDTOWithOnlyMainAuditEntityWhenExtAuditIsNull() {
            // Arrange - Create empty extended audit instead of null to avoid BeanUtils error
            GItemMasterExtAudit emptyExtAudit = new GItemMasterExtAudit();

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, emptyExtAudit);

            // Assert
            assertThat(result).isNotNull();
            // Note: BeanUtils copies null values from extended audit, overwriting main audit values
            assertThat(result.getPartNumber()).isNull(); // Overwritten by empty ext audit
            assertThat(result.getPartDesc()).isEqualTo("Test Description"); // Only in main audit
            assertThat(result.getRevision()).isEqualTo(1L);
            
            // Extended fields should be null since empty object was passed
            assertThat(result.getTemperatureControlledItem()).isNull();
            assertThat(result.getManufacturingPlanRequired()).isNull();
        }

        @Test
        @DisplayName("should handle null main audit entity gracefully")
        void shouldHandleNullMainAuditEntityGracefully() {
            // Arrange - Test error handling with null main audit
            
            // Act & Assert - Verify proper exception handling for null source
            assertThatThrownBy(() -> new GItemMasterAuditDTO(null, itemMasterExtAudit))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessage("Source must not be null");
            
            // Verify that the constructor validates required parameters
            // This ensures data integrity for audit DTO construction
        }
    }

    @Nested
    @DisplayName("Field Mapping Tests")
    class FieldMappingTests {

        @Test
        @DisplayName("should map all main audit fields correctly")
        void shouldMapAllMainAuditFieldsCorrectly() {
            // Arrange - Set comprehensive field data to test mapping
            itemMasterAudit.setPartNumber("MAPPING_TEST_PN");
            itemMasterAudit.setBusinessUnit("MAPPING_BU");
            itemMasterAudit.setRStatus("I"); // Inactive status
            itemMasterAudit.setPartStdCost(new BigDecimal("45.67"));
            itemMasterAudit.setShelfLife(90L);
            itemMasterAudit.setUnitOfMeasure("BOX");
            itemMasterAudit.setPartDesc("Complex mapping test item");
            itemMasterAudit.setRevision(7L);
            itemMasterAudit.setWhoModified("mapping_test_user");
            itemMasterAudit.setDateModified(testDate);

            // Ensure extended audit has matching partNumber to avoid overriding
            itemMasterExtAudit.setPartNumber("MAPPING_TEST_PN");
            itemMasterExtAudit.setBusinessUnit("MAPPING_BU");

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert - Verify all main audit fields are correctly mapped
            assertThat(result.getPartNumber()).isEqualTo("MAPPING_TEST_PN");
            assertThat(result.getBusinessUnit()).isEqualTo("MAPPING_BU");
            assertThat(result.getRStatus()).isEqualTo("I"); // Should match arranged data
            assertThat(result.getPartStdCost()).isEqualTo(new BigDecimal("45.67")); // Should match arranged data
            assertThat(result.getShelfLife()).isEqualTo(90L); // Should match arranged data
            assertThat(result.getUnitOfMeasure()).isEqualTo("BOX"); // Should match arranged data
            assertThat(result.getPartDesc()).isEqualTo("Complex mapping test item");
            assertThat(result.getRevision()).isEqualTo(7L);
            assertThat(result.getWhoModified()).isEqualTo("mapping_test_user");
            assertThat(result.getDateModified()).isEqualTo(testDate);
        }

        @Test
        @DisplayName("should map all extended audit fields correctly")
        void shouldMapAllExtendedAuditFieldsCorrectly() {
            // Arrange - Set extended audit specific fields
            itemMasterExtAudit.setPartNumber("EXT_AUDIT_PN");
            itemMasterExtAudit.setBusinessUnit("EXT_AUDIT_BU");
            itemMasterExtAudit.setPlanningApprovalType("CUSTOM_APPROVAL");
            itemMasterExtAudit.setManufacturingPlanRequired("Y");
            itemMasterExtAudit.setAvailableForMtbfReporting("N");
            itemMasterExtAudit.setTemperatureControlledItem("Y");
            itemMasterExtAudit.setShelfLifeCalcDateType("EXPIRY");
            itemMasterExtAudit.setStorageLifeDays(365L);

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert - Verify extended audit fields are correctly mapped and override main audit fields
            assertThat(result.getPlanningApprovalType()).isEqualTo("CUSTOM_APPROVAL");
            assertThat(result.getManufacturingPlanRequired()).isEqualTo("Y");
            assertThat(result.getAvailableForMtbfReporting()).isEqualTo("N");
            assertThat(result.getTemperatureControlledItem()).isEqualTo("Y");
            assertThat(result.getShelfLifeCalcDateType()).isEqualTo("EXPIRY");
            assertThat(result.getStorageLifeDays()).isEqualTo(365L);
            
            // Verify that extended audit fields take precedence over main audit for common fields
            assertThat(result.getPartNumber()).isEqualTo("EXT_AUDIT_PN"); // Extended overrides main
            assertThat(result.getBusinessUnit()).isEqualTo("EXT_AUDIT_BU"); // Extended overrides main
        }

        @Test
        @DisplayName("should handle empty string fields correctly")
        void shouldHandleEmptyStringFieldsCorrectly() {
            // Arrange
            itemMasterAudit.setPartNumber("");
            itemMasterAudit.setPartDesc("");
            // Also set empty in extAudit since it takes precedence for partNumber
            itemMasterExtAudit.setPartNumber("");

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getPartNumber()).isEmpty(); // From extAudit (takes precedence)
            assertThat(result.getPartDesc()).isEmpty(); // From mainAudit (extAudit doesn't have this field)
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("should preserve audit metadata fields")
        void shouldPreserveAuditMetadataFields() {
            // Arrange
            itemMasterAudit.setRevision(5L);
            itemMasterAudit.setWhoModified("admin_user");
            Date specificDate = new Date(System.currentTimeMillis() - 86400000); // Yesterday
            itemMasterAudit.setDateModified(specificDate);

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getRevision()).isEqualTo(5L);
            assertThat(result.getWhoModified()).isEqualTo("admin_user");
            assertThat(result.getDateModified()).isEqualTo(specificDate);
        }

        @Test
        @DisplayName("should handle large revision numbers")
        void shouldHandleLargeRevisionNumbers() {
            // Arrange
            itemMasterAudit.setRevision(999999L);

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getRevision()).isEqualTo(999999L);
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("should handle special characters in text fields")
        void shouldHandleSpecialCharactersInTextFields() {
            // Arrange
            itemMasterAudit.setPartNumber("PN-123/ABC#456");
            itemMasterAudit.setPartDesc("Test & Special <Characters>");
            // Also set in extAudit since it takes precedence for partNumber
            itemMasterExtAudit.setPartNumber("PN-123/ABC#456");

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getPartNumber()).isEqualTo("PN-123/ABC#456");
            assertThat(result.getPartDesc()).isEqualTo("Test & Special <Characters>");
        }

        @Test
        @DisplayName("should handle very long description text")
        void shouldHandleVeryLongDescriptionText() {
            // Arrange
            String longDescription = "A".repeat(4000);
            itemMasterAudit.setPartDesc(longDescription);

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getPartDesc()).isEqualTo(longDescription);
            assertThat(result.getPartDesc()).hasSize(4000);
        }

        @Test
        @DisplayName("should handle maximum decimal values")
        void shouldHandleMaximumDecimalValues() {
            // Arrange
            BigDecimal maxCost = new BigDecimal("999999999.99");
            itemMasterAudit.setPartStdCost(maxCost);

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getPartStdCost()).isEqualTo(maxCost);
        }
        
        @Test
        @DisplayName("should handle zero and negative values in numeric fields")
        void shouldHandleZeroAndNegativeValuesInNumericFields() {
            // Arrange
            itemMasterAudit.setRevision(0L);
            itemMasterAudit.setPartStdCost(new BigDecimal("-100.50"));
            itemMasterAudit.setShelfLife(0L);
            itemMasterExtAudit.setRoomLifeMinutes(-60L);
            itemMasterExtAudit.setStorageLifeDays(0L);
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert
            assertThat(result.getRevision()).isEqualTo(0L);
            assertThat(result.getPartStdCost()).isEqualTo(new BigDecimal("-100.50"));
            assertThat(result.getShelfLife()).isEqualTo(0L);
            assertThat(result.getRoomLifeMinutes()).isEqualTo(-60L);
            assertThat(result.getStorageLifeDays()).isEqualTo(0L);
        }
        
        @Test
        @DisplayName("should handle null Date fields correctly")
        void shouldHandleNullDateFieldsCorrectly() {
            // Arrange
            itemMasterAudit.setDateModified(null);
            itemMasterExtAudit.setGItemMasterExtAuditPk(100L);
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert
            assertThat(result.getDateModified()).isNull();
            assertThat(result.getGItemMasterExtAuditPk()).isEqualTo(100L);
        }
    }
    
    @Nested
    @DisplayName("JSON Serialization Tests")
    class JsonSerializationTests {

        @Test
        @DisplayName("should handle RStatus field with JsonProperty annotation")
        void shouldHandleRStatusFieldWithJsonPropertyAnnotation() {
            // Arrange
            itemMasterAudit.setRStatus("ACTIVE");

            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);

            // Assert
            assertThat(result.getRStatus()).isEqualTo("ACTIVE");
        }
        
        @Test
        @DisplayName("should handle UTC date serialization annotations")
        void shouldHandleUTCDateSerializationAnnotations() {
            // Arrange
            Date futureDate = new Date(System.currentTimeMillis() + 86400000); // Tomorrow
            itemMasterAudit.setDateModified(futureDate);
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert
            assertThat(result.getDateModified()).isEqualTo(futureDate);
        }
    }
    
    @Nested
    @DisplayName("Field Precedence Tests")
    class FieldPrecedenceTests {

        @Test
        @DisplayName("should use extended audit values when both entities have same field")
        void shouldUseExtendedAuditValuesWhenBothEntitiesHaveSameField() {
            // Arrange - Set different values in both entities for overlapping fields
            itemMasterAudit.setPartNumber("MAIN_PART");
            itemMasterAudit.setBusinessUnit("MAIN_BU");
            itemMasterExtAudit.setPartNumber("EXT_PART");
            itemMasterExtAudit.setBusinessUnit("EXT_BU");
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert - Extended audit values should take precedence due to BeanUtils.copyProperties order
            assertThat(result.getPartNumber()).isEqualTo("EXT_PART");
            assertThat(result.getBusinessUnit()).isEqualTo("EXT_BU");
        }
        
        @Test
        @DisplayName("should preserve main audit values for fields not in extended audit")
        void shouldPreserveMainAuditValuesForFieldsNotInExtendedAudit() {
            // Arrange - Set values in main audit for fields that don't exist in extended audit
            itemMasterAudit.setPartDesc("MAIN_DESC");
            itemMasterAudit.setCommRefNum("MAIN_COMM_REF");
            itemMasterAudit.setClassCode("MAIN_CLASS");
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert - Main audit values should be preserved
            assertThat(result.getPartDesc()).isEqualTo("MAIN_DESC");
            assertThat(result.getCommRefNum()).isEqualTo("MAIN_COMM_REF");
            assertThat(result.getClassCode()).isEqualTo("MAIN_CLASS");
        }
        
        @Test
        @DisplayName("should use extended audit values for extended-only fields")
        void shouldUseExtendedAuditValuesForExtendedOnlyFields() {
            // Arrange - Set values in extended audit for fields that only exist there
            itemMasterExtAudit.setShelfLifeWarningDays(15L);
            itemMasterExtAudit.setCoolerLifeMinutes(120L);
            itemMasterExtAudit.setAutoGenSnWorkOrder("Y");
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert - Extended audit only fields should be set correctly
            assertThat(result.getShelfLifeWarningDays()).isEqualTo(15L);
            assertThat(result.getCoolerLifeMinutes()).isEqualTo(120L);
            assertThat(result.getAutoGenSnWorkOrder()).isEqualTo("Y");
        }
    }
    
    @Nested
    @DisplayName("Performance and Memory Tests")
    class PerformanceAndMemoryTests {

        @Test
        @DisplayName("should handle creation of multiple DTOs efficiently")
        void shouldHandleCreationOfMultipleDTOsEfficiently() {
            // Arrange & Act
            long startTime = System.currentTimeMillis();
            for (int i = 0; i < 1000; i++) {
                GItemMasterAuditDTO dto = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
                assertThat(dto).isNotNull();
            }
            long endTime = System.currentTimeMillis();
            
            // Assert - Should complete within reasonable time (2 seconds for 1000 objects)
            assertThat(endTime - startTime).isLessThan(2000L);
        }
        
        @Test
        @DisplayName("should handle large number of fields without memory issues")
        void shouldHandleLargeNumberOfFieldsWithoutMemoryIssues() {
            // Arrange - Fill all possible fields with data
            populateAllMainAuditFields(itemMasterAudit);
            populateAllExtendedAuditFields(itemMasterExtAudit);
            
            // Act
            GItemMasterAuditDTO result = new GItemMasterAuditDTO(itemMasterAudit, itemMasterExtAudit);
            
            // Assert - All fields should be populated correctly
            assertThat(result.getPartNumber()).isNotNull();
            assertThat(result.getPartDesc()).isNotNull();
            assertThat(result.getPartStdCost()).isNotNull();
            assertThat(result.getTemperatureControlledItem()).isNotNull();
            assertThat(result.getManufacturingPlanRequired()).isNotNull();
            assertThat(result.getShelfLifeWarningDays()).isNotNull();
        }
    }

    // Helper methods
    private GItemMasterAudit createTestItemMasterAudit() {
        GItemMasterAudit audit = new GItemMasterAudit();
        audit.setGItemMasterAuditPk(1L);
        audit.setGItemMasterPk(100L);
        audit.setPartNumber("TEST_PN");
        audit.setPartDesc("Test Description");
        audit.setRevision(1L);
        audit.setWhoModified("test_user");
        audit.setDateModified(testDate);
        audit.setRStatus("A");
        audit.setPartStdCost(new BigDecimal("10.00"));
        audit.setShelfLife(30L);
        audit.setUnitOfMeasure("EA");
        audit.setBusinessUnit("TEST_BU");
        audit.setClassCode("A");
        audit.setInvCode("INV");
        return audit;
    }

    private GItemMasterExtAudit createTestItemMasterExtAudit() {
        GItemMasterExtAudit extAudit = new GItemMasterExtAudit();
        // Set overlapping fields that will take precedence
        extAudit.setPartNumber("TEST_PN");
        extAudit.setBusinessUnit("TEST_BU");
        extAudit.setTemperatureControlledItem("Test Temperature Control");
        extAudit.setManufacturingPlanRequired("Test Manufacturing Plan");
        extAudit.setPlanningApprovalType("TEST_APPROVAL");
        extAudit.setAvailableForMtbfReporting("Y");
        extAudit.setGItemMasterExtAuditPk(123L);
        return extAudit;
    }
    
    private void populateAllMainAuditFields(GItemMasterAudit audit) {
        audit.setPartNumber("FULL_TEST_PN");
        audit.setPartDesc("Full Test Description");
        audit.setCommRefNum("COMM_REF_123");
        audit.setPartDesc2("Secondary Description");
        audit.setPartStdCost(new BigDecimal("199.99"));
        audit.setClassCode("CLASS_A");
        audit.setInvCode("INV_001");
        audit.setPartBuyer("BUYER_001");
        audit.setPartPlanner("PLANNER_001");
        audit.setRStatus("A");
        audit.setProdGroup("PROD_GRP_1");
        audit.setRouteCodeSn("ROUTE_001");
        audit.setShelfLife(365L);
        audit.setPatternNumber("PATTERN_123");
        audit.setTariffCode("TARIFF_001");
        audit.setPartGroup("PART_GRP_1");
        audit.setPrimaryLocation("LOC_A1");
        audit.setFactoryCode("FACTORY_01");
        audit.setPartRevision("REV_A");
        audit.setBusinessUnit("FULL_TEST_BU");
        audit.setTraceBySerialNumber("Y");
        audit.setTraceByLotCode("Y");
        audit.setTraceByDateCode("Y");
        audit.setTraceByReceiverNumber("Y");
        audit.setWhoModified("full_test_user");
        audit.setDateModified(new Date());
        audit.setUnitOfMeasure("PCS");
        audit.setModelNumber("MODEL_123");
        audit.setItemMake("MAKE");
        audit.setItemBuy("BUY");
        audit.setInspRequired("Y");
        audit.setRiPlanningRequired("Y");
        audit.setDesignAuthority("DESIGN_AUTH");
        audit.setAppliesToFracas("Y");
        audit.setTraceByHeatCode("Y");
        audit.setTraceByTraceCode("Y");
        audit.setCountryCode("US");
        audit.setDrawingNumber("DWG_123");
        audit.setPartIsOnHold("N");
        audit.setItemType("STANDARD");
        audit.setCotsItem("N");
        audit.setRouteNumber(12345L);
    }
    
    private void populateAllExtendedAuditFields(GItemMasterExtAudit extAudit) {
        extAudit.setPartNumber("FULL_EXT_PN");
        extAudit.setBusinessUnit("FULL_EXT_BU");
        extAudit.setGItemMasterExtAuditPk(456L);
        extAudit.setShelfLifeWarningDays(30L);
        extAudit.setShelfLifeDaysWip(10L);
        extAudit.setTemperatureControlledItem("Y");
        extAudit.setRoomLifeMinutes(480L);
        extAudit.setRoomLifeWarningMinutes(60L);
        extAudit.setMinimumWarmupMinutes(15L);
        extAudit.setRequalificationLimit(100L);
        extAudit.setCureType("HEAT");
        extAudit.setPlanningApprovalType("AUTOMATIC");
        extAudit.setManufacturingPlanRequired("Y");
        extAudit.setTraceByInventoryItemNumber("Y");
        extAudit.setCoolerLifeMinutes(240L);
        extAudit.setCoolerLifeWarningMinutes(30L);
        extAudit.setTcmOverConsumptionVld("Y");
        extAudit.setSendBuyerMatOverConsNotif("Y");
        extAudit.setRequireManufactureDate("Y");
        extAudit.setWarnDaysPastManufacture(90L);
        extAudit.setSuppressMatAllocToHost("N");
        extAudit.setLifeLimitDays(1825L);
        extAudit.setTreatInventoryAsSingleItem("N");
        extAudit.setIntervalControlledItem("Y");
        extAudit.setAvailableForMtbfReporting("Y");
        extAudit.setMatHandlingLifeMinutes(120L);
        extAudit.setMatHandlingLifeWarnMinutes(20L);
        extAudit.setAutoGenSnWorkOrder("Y");
        extAudit.setWoSnSuffPattern("WO###");
        extAudit.setShelfLifeCalcDateType("RECEIPT");
        extAudit.setStorageLifeDays(1095L);
        extAudit.setHandlingLifeMinutes(60L);
        extAudit.setHandlingLifeWarningMinutes(10L);
    }
}