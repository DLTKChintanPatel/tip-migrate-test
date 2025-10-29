package com.tiptech.tipqadatamodel.domain;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.util.Date;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("GVendor Domain Tests")
class GVendorTest {

    private GVendor vendor;
    private Date testDate;

    @BeforeEach
    void setUp() {
        vendor = new GVendor();
        testDate = new Date();
    }

    @Nested
    @DisplayName("Constructor Tests")
    class ConstructorTests {

        @Test
        @DisplayName("Should create GVendor with default constructor")
        void shouldCreateGVendorWithDefaultConstructor() {
            GVendor newVendor = new GVendor();
            
            assertThat(newVendor).isNotNull();
            assertThat(newVendor.getCalibrationSupplier()).isNull();
            assertThat(newVendor.getSuppressEscalationEmail()).isNull();
        }

        @Test
        @DisplayName("Should create GVendor with basic constructor")
        void shouldCreateGVendorWithBasicConstructor() {
            GVendor newVendor = new GVendor(1L, "V001", "A", "A", "BU001", 100L, "CAT001", "ACTIVE", "Y", "HOST001", "Y");
            
            assertThat(newVendor.getGVendorPk()).isEqualTo(1L);
            assertThat(newVendor.getVNumber()).isEqualTo("V001");
            assertThat(newVendor.getVStatus()).isEqualTo("A");
            assertThat(newVendor.getRStatus()).isEqualTo("A");
            assertThat(newVendor.getBusinessUnit()).isEqualTo("BU001");
            assertThat(newVendor.getAttachmentGrp()).isEqualTo(100L);
            assertThat(newVendor.getSrCategory()).isEqualTo("CAT001");
            assertThat(newVendor.getSupplierStatus()).isEqualTo("ACTIVE");
            assertThat(newVendor.getAppliesToFracas()).isEqualTo("Y");
            assertThat(newVendor.getFromHost()).isEqualTo("HOST001");
            assertThat(newVendor.getToolMfgOnly()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should create GVendor with Object array constructor")
        void shouldCreateGVendorWithObjectArrayConstructor() {
            Object[] data = new Object[54];
            data[0] = new BigDecimal(1);
            data[1] = "V001";
            data[2] = "Test Vendor";
            data[3] = "A";
            data[4] = testDate;
            data[5] = "BUSS001";
            data[6] = "LABOR001";
            data[7] = "5";
            data[8] = "4";
            data[9] = "3";
            data[10] = "2";
            data[11] = new BigDecimal("85.5");
            data[12] = new BigDecimal("86.5");
            data[13] = new BigDecimal("87.5");
            data[14] = new BigDecimal("90.0");
            data[15] = new BigDecimal("91.0");
            data[16] = new BigDecimal("92.0");
            data[17] = new BigDecimal("95.0");
            data[18] = new BigDecimal("100.0");
            data[19] = "TYPE001";
            data[20] = new BigDecimal(12345);
            data[21] = testDate;
            data[22] = "R";
            data[23] = new BigDecimal(12);
            data[24] = new BigDecimal(2024);
            data[25] = "SERVICE";
            data[26] = "ACTIVE";
            data[27] = new BigDecimal("88.5");
            data[28] = new BigDecimal("89.5");
            data[29] = "BU001";
            data[30] = new BigDecimal(200);
            data[31] = "CAT001";
            data[32] = new BigDecimal("10000.00");
            data[33] = new BigDecimal("9000.00");
            data[34] = new BigDecimal("8000.00");
            data[35] = "APPROVED";
            data[36] = "Y";
            data[37] = "PARENT001";
            data[38] = "AGENCY001";
            data[39] = "ENTERPRISE001";
            data[40] = "HOST001";
            data[41] = "MRP001";
            data[42] = "ORG001";
            data[43] = testDate;
            data[44] = testDate;
            data[45] = "Y";
            data[46] = "SUBTIER001";
            data[47] = "RI_ACTIVE";
            data[48] = "PO_ACTIVE";
            data[49] = "NC_ACTIVE";
            data[50] = "RQ_ACTIVE";

            GVendor newVendor = new GVendor(data);
            
            assertThat(newVendor.getGVendorPk()).isEqualTo(1L);
            assertThat(newVendor.getVNumber()).isEqualTo("V001");
            assertThat(newVendor.getVName()).isEqualTo("Test Vendor");
            assertThat(newVendor.getVStatus()).isEqualTo("A");
            assertThat(newVendor.getVLastRec()).isEqualTo(testDate);
            assertThat(newVendor.getBusinessUnit()).isEqualTo("BU001");
            assertThat(newVendor.getToolMfgOnly()).isEqualTo("Y");
            assertThat(newVendor.getSubtierType()).isEqualTo("SUBTIER001");
            assertThat(newVendor.getRiActivity()).isEqualTo("RI_ACTIVE");
            assertThat(newVendor.getPoActivity()).isEqualTo("PO_ACTIVE");
            assertThat(newVendor.getNcActivity()).isEqualTo("NC_ACTIVE");
            assertThat(newVendor.getRiQualityActivity()).isEqualTo("RQ_ACTIVE");
        }

        @Test
        @DisplayName("Should handle null values in Object array constructor")
        void shouldHandleNullValuesInObjectArrayConstructor() {
            Object[] data = new Object[54];
            data[0] = null;
            data[1] = "V001";
            data[2] = null;
            data[3] = "A";
            // All other fields null
            
            GVendor newVendor = new GVendor(data);
            
            assertThat(newVendor.getGVendorPk()).isEqualTo(0L);
            assertThat(newVendor.getVNumber()).isEqualTo("V001");
            assertThat(newVendor.getVName()).isNull();
            assertThat(newVendor.getVStatus()).isEqualTo("A");
            assertThat(newVendor.getVLastRec()).isNull();
            assertThat(newVendor.getSupplierMtsn()).isNull();
            assertThat(newVendor.getVOverall()).isNull();
            assertThat(newVendor.getVQuality()).isNull();
            assertThat(newVendor.getAttachmentGrp()).isEqualTo(0L);
        }
    }

    @Nested
    @DisplayName("Calibration Supplier Field Tests")
    class CalibrationSupplierFieldTests {

        @Test
        @DisplayName("Should set and get calibration supplier when value is T")
        void shouldSetAndGetCalibrationSupplierWhenValueIsT() {
            vendor.setCalibrationSupplier("T");
            
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should set and get calibration supplier when value is F")
        void shouldSetAndGetCalibrationSupplierWhenValueIsF() {
            vendor.setCalibrationSupplier("F");
            
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle null calibration supplier value")
        void shouldHandleNullCalibrationSupplierValue() {
            vendor.setCalibrationSupplier(null);
            
            assertThat(vendor.getCalibrationSupplier()).isNull();
        }

        @Test
        @DisplayName("Should handle empty calibration supplier value")
        void shouldHandleEmptyCalibrationSupplierValue() {
            vendor.setCalibrationSupplier("");
            
            assertThat(vendor.getCalibrationSupplier()).isEmpty();
        }

        @Test
        @DisplayName("Should handle whitespace calibration supplier value")
        void shouldHandleWhitespaceCalibrationSupplierValue() {
            vendor.setCalibrationSupplier("  ");
            
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("  ");
        }
    }

    @Nested
    @DisplayName("Suppress Escalation Email Field Tests")
    class SuppressEscalationEmailFieldTests {

        @Test
        @DisplayName("Should set and get suppress escalation email when value is T")
        void shouldSetAndGetSuppressEscalationEmailWhenValueIsT() {
            vendor.setSuppressEscalationEmail("T");
            
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should set and get suppress escalation email when value is F")
        void shouldSetAndGetSuppressEscalationEmailWhenValueIsF() {
            vendor.setSuppressEscalationEmail("F");
            
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle null suppress escalation email value")
        void shouldHandleNullSuppressEscalationEmailValue() {
            vendor.setSuppressEscalationEmail(null);
            
            assertThat(vendor.getSuppressEscalationEmail()).isNull();
        }

        @Test
        @DisplayName("Should handle empty suppress escalation email value")
        void shouldHandleEmptySuppressEscalationEmailValue() {
            vendor.setSuppressEscalationEmail("");
            
            assertThat(vendor.getSuppressEscalationEmail()).isEmpty();
        }

        @Test
        @DisplayName("Should handle whitespace suppress escalation email value")
        void shouldHandleWhitespaceSuppressEscalationEmailValue() {
            vendor.setSuppressEscalationEmail("  ");
            
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("  ");
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("Should handle calibration supplier and suppress escalation email combination")
        void shouldHandleCalibrationSupplierAndSuppressEscalationEmailCombination() {
            vendor.setCalibrationSupplier("T");
            vendor.setSuppressEscalationEmail("T");
            
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("T");
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should handle non-calibration supplier with suppress escalation email false")
        void shouldHandleNonCalibrationSupplierWithSuppressEscalationEmailFalse() {
            vendor.setCalibrationSupplier("F");
            vendor.setSuppressEscalationEmail("F");
            
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("F");
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle toolMfgOnly field along with new calibration fields")
        void shouldHandleToolMfgOnlyFieldAlongWithNewCalibrationFields() {
            vendor.setToolMfgOnly("Y");
            vendor.setCalibrationSupplier("T");
            vendor.setSuppressEscalationEmail("T");
            
            assertThat(vendor.getToolMfgOnly()).isEqualTo("Y");
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("T");
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("T");
        }
    }

    @Nested
    @DisplayName("Existing Field Tests")
    class ExistingFieldTests {

        @Test
        @DisplayName("Should set and get vendor number")
        void shouldSetAndGetVendorNumber() {
            vendor.setVNumber("V001");
            
            assertThat(vendor.getVNumber()).isEqualTo("V001");
        }

        @Test
        @DisplayName("Should set and get vendor name")
        void shouldSetAndGetVendorName() {
            vendor.setVName("Test Vendor");
            
            assertThat(vendor.getVName()).isEqualTo("Test Vendor");
        }

        @Test
        @DisplayName("Should set and get vendor status")
        void shouldSetAndGetVendorStatus() {
            vendor.setVStatus("A");
            
            assertThat(vendor.getVStatus()).isEqualTo("A");
        }

        @Test
        @DisplayName("Should set and get business unit")
        void shouldSetAndGetBusinessUnit() {
            vendor.setBusinessUnit("BU001");
            
            assertThat(vendor.getBusinessUnit()).isEqualTo("BU001");
        }

        @Test
        @DisplayName("Should set and get supplier status")
        void shouldSetAndGetSupplierStatus() {
            vendor.setSupplierStatus("ACTIVE");
            
            assertThat(vendor.getSupplierStatus()).isEqualTo("ACTIVE");
        }

        @Test
        @DisplayName("Should set and get overall ratings")
        void shouldSetAndGetOverallRatings() {
            BigDecimal rating = new BigDecimal("85.5");
            vendor.setVOverall(rating);
            
            assertThat(vendor.getVOverall()).isEqualByComparingTo(rating);
        }

        @Test
        @DisplayName("Should set and get quality ratings")
        void shouldSetAndGetQualityRatings() {
            BigDecimal rating = new BigDecimal("90.0");
            vendor.setVQuality(rating);
            
            assertThat(vendor.getVQuality()).isEqualByComparingTo(rating);
        }

        @Test
        @DisplayName("Should set and get supplier MTSN")
        void shouldSetAndGetSupplierMtsn() {
            vendor.setSupplierMtsn(12345L);
            
            assertThat(vendor.getSupplierMtsn()).isEqualTo(12345L);
        }

        @Test
        @DisplayName("Should set and get dock date")
        void shouldSetAndGetDockDate() {
            vendor.setDockDate(testDate);
            
            assertThat(vendor.getDockDate()).isEqualTo(testDate);
        }

        @Test
        @DisplayName("Should set and get attachment group")
        void shouldSetAndGetAttachmentGroup() {
            vendor.setAttachmentGrp(200L);
            
            assertThat(vendor.getAttachmentGrp()).isEqualTo(200L);
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("Should handle maximum long value for primary key")
        void shouldHandleMaximumLongValueForPrimaryKey() {
            vendor.setGVendorPk(Long.MAX_VALUE);
            
            assertThat(vendor.getGVendorPk()).isEqualTo(Long.MAX_VALUE);
        }

        @Test
        @DisplayName("Should handle minimum long value for primary key")
        void shouldHandleMinimumLongValueForPrimaryKey() {
            vendor.setGVendorPk(Long.MIN_VALUE);
            
            assertThat(vendor.getGVendorPk()).isEqualTo(Long.MIN_VALUE);
        }

        @Test
        @DisplayName("Should handle zero value for primary key")
        void shouldHandleZeroValueForPrimaryKey() {
            vendor.setGVendorPk(0L);
            
            assertThat(vendor.getGVendorPk()).isEqualTo(0L);
        }

        @Test
        @DisplayName("Should handle large BigDecimal values")
        void shouldHandleLargeBigDecimalValues() {
            BigDecimal largeValue = new BigDecimal("999999999.99");
            vendor.setVOverall(largeValue);
            
            assertThat(vendor.getVOverall()).isEqualByComparingTo(largeValue);
        }

        @Test
        @DisplayName("Should handle negative BigDecimal values")
        void shouldHandleNegativeBigDecimalValues() {
            BigDecimal negativeValue = new BigDecimal("-100.00");
            vendor.setVOverall(negativeValue);
            
            assertThat(vendor.getVOverall()).isEqualByComparingTo(negativeValue);
        }

        @Test
        @DisplayName("Should handle null BigDecimal values")
        void shouldHandleNullBigDecimalValues() {
            vendor.setVOverall(null);
            vendor.setVQuality(null);
            
            assertThat(vendor.getVOverall()).isNull();
            assertThat(vendor.getVQuality()).isNull();
        }

        @Test
        @DisplayName("Should handle null Long values")
        void shouldHandleNullLongValues() {
            vendor.setSupplierMtsn(null);
            vendor.setRatemonth(null);
            vendor.setRateyear(null);
            
            assertThat(vendor.getSupplierMtsn()).isNull();
            assertThat(vendor.getRatemonth()).isNull();
            assertThat(vendor.getRateyear()).isNull();
        }

        @Test
        @DisplayName("Should handle null Date values")
        void shouldHandleNullDateValues() {
            vendor.setVLastRec(null);
            vendor.setDockDate(null);
            vendor.setHostLastImportDate(null);
            vendor.setDateLastLogin(null);
            
            assertThat(vendor.getVLastRec()).isNull();
            assertThat(vendor.getDockDate()).isNull();
            assertThat(vendor.getHostLastImportDate()).isNull();
            assertThat(vendor.getDateLastLogin()).isNull();
        }

        @Test
        @DisplayName("Should handle very long string values")
        void shouldHandleVeryLongStringValues() {
            String longString = "A".repeat(1000);
            vendor.setVName(longString);
            
            assertThat(vendor.getVName()).isEqualTo(longString);
        }

        @Test
        @DisplayName("Should handle special characters in string values")
        void shouldHandleSpecialCharactersInStringValues() {
            String specialString = "Test@#$%^&*()_+-=[]{}|;':\",./<>?";
            vendor.setVName(specialString);
            
            assertThat(vendor.getVName()).isEqualTo(specialString);
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should handle complete vendor setup for calibration supplier")
        void shouldHandleCompleteVendorSetupForCalibrationSupplier() {
            vendor.setGVendorPk(1L);
            vendor.setVNumber("CAL001");
            vendor.setVName("Calibration Supplier Inc");
            vendor.setVStatus("A");
            vendor.setBusinessUnit("BU001");
            vendor.setSupplierStatus("ACTIVE");
            vendor.setToolMfgOnly("Y");
            vendor.setCalibrationSupplier("T");
            vendor.setSuppressEscalationEmail("T");
            vendor.setVOverall(new BigDecimal("95.0"));
            vendor.setVQuality(new BigDecimal("98.0"));
            vendor.setFromHost("HOST001");
            vendor.setAppliesToFracas("Y");
            
            assertThat(vendor.getGVendorPk()).isEqualTo(1L);
            assertThat(vendor.getVNumber()).isEqualTo("CAL001");
            assertThat(vendor.getVName()).isEqualTo("Calibration Supplier Inc");
            assertThat(vendor.getVStatus()).isEqualTo("A");
            assertThat(vendor.getBusinessUnit()).isEqualTo("BU001");
            assertThat(vendor.getSupplierStatus()).isEqualTo("ACTIVE");
            assertThat(vendor.getToolMfgOnly()).isEqualTo("Y");
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("T");
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("T");
            assertThat(vendor.getVOverall()).isEqualByComparingTo(new BigDecimal("95.0"));
            assertThat(vendor.getVQuality()).isEqualByComparingTo(new BigDecimal("98.0"));
            assertThat(vendor.getFromHost()).isEqualTo("HOST001");
            assertThat(vendor.getAppliesToFracas()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should handle complete vendor setup for regular supplier")
        void shouldHandleCompleteVendorSetupForRegularSupplier() {
            vendor.setGVendorPk(2L);
            vendor.setVNumber("REG001");
            vendor.setVName("Regular Supplier Inc");
            vendor.setVStatus("A");
            vendor.setBusinessUnit("BU002");
            vendor.setSupplierStatus("ACTIVE");
            vendor.setToolMfgOnly("N");
            vendor.setCalibrationSupplier("F");
            vendor.setSuppressEscalationEmail("F");
            vendor.setVOverall(new BigDecimal("85.0"));
            vendor.setVQuality(new BigDecimal("88.0"));
            vendor.setFromHost("HOST002");
            vendor.setAppliesToFracas("N");
            
            assertThat(vendor.getGVendorPk()).isEqualTo(2L);
            assertThat(vendor.getVNumber()).isEqualTo("REG001");
            assertThat(vendor.getVName()).isEqualTo("Regular Supplier Inc");
            assertThat(vendor.getVStatus()).isEqualTo("A");
            assertThat(vendor.getBusinessUnit()).isEqualTo("BU002");
            assertThat(vendor.getSupplierStatus()).isEqualTo("ACTIVE");
            assertThat(vendor.getToolMfgOnly()).isEqualTo("N");
            assertThat(vendor.getCalibrationSupplier()).isEqualTo("F");
            assertThat(vendor.getSuppressEscalationEmail()).isEqualTo("F");
            assertThat(vendor.getVOverall()).isEqualByComparingTo(new BigDecimal("85.0"));
            assertThat(vendor.getVQuality()).isEqualByComparingTo(new BigDecimal("88.0"));
            assertThat(vendor.getFromHost()).isEqualTo("HOST002");
            assertThat(vendor.getAppliesToFracas()).isEqualTo("N");
        }
    }
}