package com.tiptech.tipqadatamodel.dto;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("FindSupplierRequestDTO Tests")
class FindSupplierRequestDTOTest {

    private FindSupplierRequestDTO findSupplierRequestDTO;
    private Date testDate;

    @BeforeEach
    void setUp() {
        findSupplierRequestDTO = new FindSupplierRequestDTO();
        testDate = new Date();
    }

    @Nested
    @DisplayName("Calibration Supplier Field Tests")
    class CalibrationSupplierFieldTests {

        @Test
        @DisplayName("Should set and get calibration supplier when value is T")
        void shouldSetAndGetCalibrationSupplierWhenValueIsT() {
            findSupplierRequestDTO.setCalibrationSupplier("T");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
        }

        @Test
        @DisplayName("Should set and get calibration supplier when value is F")
        void shouldSetAndGetCalibrationSupplierWhenValueIsF() {
            findSupplierRequestDTO.setCalibrationSupplier("F");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("F");
        }

        @Test
        @DisplayName("Should handle null calibration supplier value")
        void shouldHandleNullCalibrationSupplierValue() {
            findSupplierRequestDTO.setCalibrationSupplier(null);
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isNull();
        }

        @Test
        @DisplayName("Should handle empty calibration supplier value")
        void shouldHandleEmptyCalibrationSupplierValue() {
            findSupplierRequestDTO.setCalibrationSupplier("");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEmpty();
        }

        @Test
        @DisplayName("Should handle whitespace calibration supplier value")
        void shouldHandleWhitespaceCalibrationSupplierValue() {
            findSupplierRequestDTO.setCalibrationSupplier("  ");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("  ");
        }

        @Test
        @DisplayName("Should handle wildcard calibration supplier value")
        void shouldHandleWildcardCalibrationSupplierValue() {
            findSupplierRequestDTO.setCalibrationSupplier("%");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("%");
        }

        @Test
        @DisplayName("Should handle complex wildcard calibration supplier value")
        void shouldHandleComplexWildcardCalibrationSupplierValue() {
            findSupplierRequestDTO.setCalibrationSupplier("T%F");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T%F");
        }
    }

    @Nested
    @DisplayName("Basic Field Tests")
    class BasicFieldTests {

        @Test
        @DisplayName("Should set and get supplier")
        void shouldSetAndGetSupplier() {
            findSupplierRequestDTO.setSupplier("V001");
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEqualTo("V001");
        }

        @Test
        @DisplayName("Should set and get site code")
        void shouldSetAndGetSiteCode() {
            findSupplierRequestDTO.setSiteCode("SITE001");
            
            assertThat(findSupplierRequestDTO.getSiteCode()).isEqualTo("SITE001");
        }

        @Test
        @DisplayName("Should set and get supplier name")
        void shouldSetAndGetSupplierName() {
            findSupplierRequestDTO.setSupplierName("Test Supplier");
            
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo("Test Supplier");
        }

        @Test
        @DisplayName("Should set and get supplier name2")
        void shouldSetAndGetSupplierName2() {
            findSupplierRequestDTO.setSupplierName2("Test Supplier 2");
            
            assertThat(findSupplierRequestDTO.getSupplierName2()).isEqualTo("Test Supplier 2");
        }

        @Test
        @DisplayName("Should set and get supplier category")
        void shouldSetAndGetSupplierCategory() {
            findSupplierRequestDTO.setSrCategory("CALIBRATION");
            
            assertThat(findSupplierRequestDTO.getSrCategory()).isEqualTo("CALIBRATION");
        }

        @Test
        @DisplayName("Should set and get city")
        void shouldSetAndGetCity() {
            findSupplierRequestDTO.setCity("New York");
            
            assertThat(findSupplierRequestDTO.getCity()).isEqualTo("New York");
        }

        @Test
        @DisplayName("Should set and get state")
        void shouldSetAndGetState() {
            findSupplierRequestDTO.setState("NY");
            
            assertThat(findSupplierRequestDTO.getState()).isEqualTo("NY");
        }

        @Test
        @DisplayName("Should set and get purchasing contact")
        void shouldSetAndGetPurchasingContact() {
            findSupplierRequestDTO.setPurchasingContact("John Doe");
            
            assertThat(findSupplierRequestDTO.getPurchasingContact()).isEqualTo("John Doe");
        }

        @Test
        @DisplayName("Should set and get quality contact")
        void shouldSetAndGetQualityContact() {
            findSupplierRequestDTO.setQualityContact("Jane Smith");
            
            assertThat(findSupplierRequestDTO.getQualityContact()).isEqualTo("Jane Smith");
        }

        @Test
        @DisplayName("Should set and get supplier type")
        void shouldSetAndGetSupplierType() {
            findSupplierRequestDTO.setSupplierType("SERVICE");
            
            assertThat(findSupplierRequestDTO.getSupplierType()).isEqualTo("SERVICE");
        }

        @Test
        @DisplayName("Should set and get certified")
        void shouldSetAndGetCertified() {
            findSupplierRequestDTO.setCertified("Y");
            
            assertThat(findSupplierRequestDTO.getCertified()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should set and get MRP status")
        void shouldSetAndGetMrpStatus() {
            findSupplierRequestDTO.setMrpStatus("ACTIVE");
            
            assertThat(findSupplierRequestDTO.getMrpStatus()).isEqualTo("ACTIVE");
        }

        @Test
        @DisplayName("Should set and get manufacturing only")
        void shouldSetAndGetMfgOnly() {
            findSupplierRequestDTO.setMfgOnly("Y");
            
            assertThat(findSupplierRequestDTO.getMfgOnly()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should set and get parent supplier ID")
        void shouldSetAndGetParentSupplierId() {
            findSupplierRequestDTO.setParentSupplierId("P001");
            
            assertThat(findSupplierRequestDTO.getParentSupplierId()).isEqualTo("P001");
        }

        @Test
        @DisplayName("Should set and get business unit")
        void shouldSetAndGetBusinessUnit() {
            findSupplierRequestDTO.setBusinessUnit("BU001");
            
            assertThat(findSupplierRequestDTO.getBusinessUnit()).isEqualTo("BU001");
        }

        @Test
        @DisplayName("Should set and get subtier type")
        void shouldSetAndGetSubtierType() {
            findSupplierRequestDTO.setSubtierType("B");
            
            assertThat(findSupplierRequestDTO.getSubtierType()).isEqualTo("B");
        }

        @Test
        @DisplayName("Should set and get use request business unit only")
        void shouldSetAndGetUseReqBuOnly() {
            findSupplierRequestDTO.setUseReqBuOnly(true);
            
            assertThat(findSupplierRequestDTO.getUseReqBuOnly()).isTrue();
        }
    }

    @Nested
    @DisplayName("Date Field Tests")
    class DateFieldTests {

        @Test
        @DisplayName("Should set and get date last surveyed from")
        void shouldSetAndGetDateLastSurveyedFrom() {
            findSupplierRequestDTO.setDateLastSurvayedFrom(testDate);
            
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isEqualTo(testDate);
        }

        @Test
        @DisplayName("Should set and get date last surveyed to")
        void shouldSetAndGetDateLastSurveyedTo() {
            findSupplierRequestDTO.setDateLastSurvayedTo(testDate);
            
            assertThat(findSupplierRequestDTO.getDateLastSurvayedTo()).isEqualTo(testDate);
        }

        @Test
        @DisplayName("Should handle null date last surveyed from")
        void shouldHandleNullDateLastSurveyedFrom() {
            findSupplierRequestDTO.setDateLastSurvayedFrom(null);
            
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isNull();
        }

        @Test
        @DisplayName("Should handle null date last surveyed to")
        void shouldHandleNullDateLastSurveyedTo() {
            findSupplierRequestDTO.setDateLastSurvayedTo(null);
            
            assertThat(findSupplierRequestDTO.getDateLastSurvayedTo()).isNull();
        }

        @Test
        @DisplayName("Should handle date range with from and to dates")
        void shouldHandleDateRangeWithFromAndToDates() {
            Date fromDate = new Date(System.currentTimeMillis() - 86400000); // 1 day ago
            Date toDate = new Date(); // now
            
            findSupplierRequestDTO.setDateLastSurvayedFrom(fromDate);
            findSupplierRequestDTO.setDateLastSurvayedTo(toDate);
            
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isEqualTo(fromDate);
            assertThat(findSupplierRequestDTO.getDateLastSurvayedTo()).isEqualTo(toDate);
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isBefore(findSupplierRequestDTO.getDateLastSurvayedTo());
        }
    }

    @Nested
    @DisplayName("Supplier Site Code Map Tests")
    class SupplierSiteCodeMapTests {

        @Test
        @DisplayName("Should set and get supplier site code map")
        void shouldSetAndGetSupplierSiteCodeMap() {
            Map<String, Set<String>> siteCodeMap = new HashMap<>();
            Set<String> siteCodes = new HashSet<>();
            siteCodes.add("SITE001");
            siteCodes.add("SITE002");
            siteCodeMap.put("V001", siteCodes);
            
            findSupplierRequestDTO.setSupplierSiteCodeMap(siteCodeMap);
            
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).isEqualTo(siteCodeMap);
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap().get("V001")).containsExactlyInAnyOrder("SITE001", "SITE002");
        }

        @Test
        @DisplayName("Should handle null supplier site code map")
        void shouldHandleNullSupplierSiteCodeMap() {
            findSupplierRequestDTO.setSupplierSiteCodeMap(null);
            
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).isNull();
        }

        @Test
        @DisplayName("Should handle empty supplier site code map")
        void shouldHandleEmptySupplierSiteCodeMap() {
            Map<String, Set<String>> emptySiteCodeMap = new HashMap<>();
            findSupplierRequestDTO.setSupplierSiteCodeMap(emptySiteCodeMap);
            
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).isEmpty();
        }

        @Test
        @DisplayName("Should handle multiple suppliers in site code map")
        void shouldHandleMultipleSuppliersInSiteCodeMap() {
            Map<String, Set<String>> siteCodeMap = new HashMap<>();
            
            Set<String> siteCodes1 = new HashSet<>();
            siteCodes1.add("SITE001");
            siteCodes1.add("SITE002");
            siteCodeMap.put("V001", siteCodes1);
            
            Set<String> siteCodes2 = new HashSet<>();
            siteCodes2.add("SITE003");
            siteCodes2.add("SITE004");
            siteCodeMap.put("V002", siteCodes2);
            
            findSupplierRequestDTO.setSupplierSiteCodeMap(siteCodeMap);
            
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).hasSize(2);
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap().get("V001")).containsExactlyInAnyOrder("SITE001", "SITE002");
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap().get("V002")).containsExactlyInAnyOrder("SITE003", "SITE004");
        }
    }

    @Nested
    @DisplayName("Wildcard Pattern Tests")
    class WildcardPatternTests {

        @Test
        @DisplayName("Should handle wildcard patterns in supplier field")
        void shouldHandleWildcardPatternsInSupplierField() {
            findSupplierRequestDTO.setSupplier("V%");
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEqualTo("V%");
        }

        @Test
        @DisplayName("Should handle wildcard patterns in supplier name field")
        void shouldHandleWildcardPatternsInSupplierNameField() {
            findSupplierRequestDTO.setSupplierName("Test%");
            
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo("Test%");
        }

        @Test
        @DisplayName("Should handle wildcard patterns in multiple fields")
        void shouldHandleWildcardPatternsInMultipleFields() {
            findSupplierRequestDTO.setSupplier("V%");
            findSupplierRequestDTO.setSupplierName("Test%");
            findSupplierRequestDTO.setCity("New%");
            findSupplierRequestDTO.setState("N%");
            findSupplierRequestDTO.setCalibrationSupplier("T%");
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEqualTo("V%");
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo("Test%");
            assertThat(findSupplierRequestDTO.getCity()).isEqualTo("New%");
            assertThat(findSupplierRequestDTO.getState()).isEqualTo("N%");
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T%");
        }
    }

    @Nested
    @DisplayName("Business Logic Tests")
    class BusinessLogicTests {

        @Test
        @DisplayName("Should handle calibration supplier filter with supplier type SERVICE")
        void shouldHandleCalibrationSupplierFilterWithSupplierTypeService() {
            findSupplierRequestDTO.setCalibrationSupplier("T");
            findSupplierRequestDTO.setSupplierType("SERVICE");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
            assertThat(findSupplierRequestDTO.getSupplierType()).isEqualTo("SERVICE");
        }

        @Test
        @DisplayName("Should handle non-calibration supplier filter with supplier type MANUFACTURING")
        void shouldHandleNonCalibrationSupplierFilterWithSupplierTypeManufacturing() {
            findSupplierRequestDTO.setCalibrationSupplier("F");
            findSupplierRequestDTO.setSupplierType("MANUFACTURING");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("F");
            assertThat(findSupplierRequestDTO.getSupplierType()).isEqualTo("MANUFACTURING");
        }

        @Test
        @DisplayName("Should handle calibration supplier with manufacturing only flag")
        void shouldHandleCalibrationSupplierWithManufacturingOnlyFlag() {
            findSupplierRequestDTO.setCalibrationSupplier("T");
            findSupplierRequestDTO.setMfgOnly("Y");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
            assertThat(findSupplierRequestDTO.getMfgOnly()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should handle calibration supplier with certified flag")
        void shouldHandleCalibrationSupplierWithCertifiedFlag() {
            findSupplierRequestDTO.setCalibrationSupplier("T");
            findSupplierRequestDTO.setCertified("Y");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
            assertThat(findSupplierRequestDTO.getCertified()).isEqualTo("Y");
        }

        @Test
        @DisplayName("Should handle calibration supplier with subtier type")
        void shouldHandleCalibrationSupplierWithSubtierType() {
            findSupplierRequestDTO.setCalibrationSupplier("T");
            findSupplierRequestDTO.setSubtierType("B");
            
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
            assertThat(findSupplierRequestDTO.getSubtierType()).isEqualTo("B");
        }
    }

    @Nested
    @DisplayName("Edge Cases Tests")
    class EdgeCasesTests {

        @Test
        @DisplayName("Should handle very long string values")
        void shouldHandleVeryLongStringValues() {
            String longString = "A".repeat(1000);
            findSupplierRequestDTO.setSupplierName(longString);
            findSupplierRequestDTO.setCalibrationSupplier(longString);
            
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo(longString);
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo(longString);
        }

        @Test
        @DisplayName("Should handle special characters in string values")
        void shouldHandleSpecialCharactersInStringValues() {
            String specialString = "Test@#$%^&*()_+-=[]{}|;':\",./<>?";
            findSupplierRequestDTO.setSupplierName(specialString);
            findSupplierRequestDTO.setCalibrationSupplier(specialString);
            
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo(specialString);
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo(specialString);
        }

        @Test
        @DisplayName("Should handle unicode characters in string values")
        void shouldHandleUnicodeCharactersInStringValues() {
            String unicodeString = "测试供应商 供应商名称";
            findSupplierRequestDTO.setSupplierName(unicodeString);
            findSupplierRequestDTO.setCalibrationSupplier(unicodeString);
            
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo(unicodeString);
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo(unicodeString);
        }

        @Test
        @DisplayName("Should handle all null values")
        void shouldHandleAllNullValues() {
            findSupplierRequestDTO.setSupplier(null);
            findSupplierRequestDTO.setSupplierName(null);
            findSupplierRequestDTO.setCalibrationSupplier(null);
            findSupplierRequestDTO.setDateLastSurvayedFrom(null);
            findSupplierRequestDTO.setDateLastSurvayedTo(null);
            findSupplierRequestDTO.setSupplierSiteCodeMap(null);
            
            assertThat(findSupplierRequestDTO.getSupplier()).isNull();
            assertThat(findSupplierRequestDTO.getSupplierName()).isNull();
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isNull();
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isNull();
            assertThat(findSupplierRequestDTO.getDateLastSurvayedTo()).isNull();
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).isNull();
        }

        @Test
        @DisplayName("Should handle all empty string values")
        void shouldHandleAllEmptyStringValues() {
            findSupplierRequestDTO.setSupplier("");
            findSupplierRequestDTO.setSupplierName("");
            findSupplierRequestDTO.setCalibrationSupplier("");
            findSupplierRequestDTO.setCity("");
            findSupplierRequestDTO.setState("");
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEmpty();
            assertThat(findSupplierRequestDTO.getSupplierName()).isEmpty();
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEmpty();
            assertThat(findSupplierRequestDTO.getCity()).isEmpty();
            assertThat(findSupplierRequestDTO.getState()).isEmpty();
        }
    }

    @Nested
    @DisplayName("Integration Tests")
    class IntegrationTests {

        @Test
        @DisplayName("Should handle complete supplier search request for calibration supplier")
        void shouldHandleCompleteSupplierSearchRequestForCalibrationSupplier() {
            Map<String, Set<String>> siteCodeMap = new HashMap<>();
            Set<String> siteCodes = new HashSet<>();
            siteCodes.add("SITE001");
            siteCodes.add("SITE002");
            siteCodeMap.put("V001", siteCodes);
            
            findSupplierRequestDTO.setSupplier("CAL%");
            findSupplierRequestDTO.setSupplierName("Calibration%");
            findSupplierRequestDTO.setSupplierType("SERVICE");
            findSupplierRequestDTO.setSrCategory("CALIBRATION");
            findSupplierRequestDTO.setCalibrationSupplier("T");
            findSupplierRequestDTO.setMfgOnly("Y");
            findSupplierRequestDTO.setCertified("Y");
            findSupplierRequestDTO.setCity("New York");
            findSupplierRequestDTO.setState("NY");
            findSupplierRequestDTO.setBusinessUnit("BU001");
            findSupplierRequestDTO.setSubtierType("B");
            findSupplierRequestDTO.setUseReqBuOnly(true);
            findSupplierRequestDTO.setSupplierSiteCodeMap(siteCodeMap);
            findSupplierRequestDTO.setDateLastSurvayedFrom(new Date(System.currentTimeMillis() - 86400000));
            findSupplierRequestDTO.setDateLastSurvayedTo(new Date());
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEqualTo("CAL%");
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo("Calibration%");
            assertThat(findSupplierRequestDTO.getSupplierType()).isEqualTo("SERVICE");
            assertThat(findSupplierRequestDTO.getSrCategory()).isEqualTo("CALIBRATION");
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("T");
            assertThat(findSupplierRequestDTO.getMfgOnly()).isEqualTo("Y");
            assertThat(findSupplierRequestDTO.getCertified()).isEqualTo("Y");
            assertThat(findSupplierRequestDTO.getCity()).isEqualTo("New York");
            assertThat(findSupplierRequestDTO.getState()).isEqualTo("NY");
            assertThat(findSupplierRequestDTO.getBusinessUnit()).isEqualTo("BU001");
            assertThat(findSupplierRequestDTO.getSubtierType()).isEqualTo("B");
            assertThat(findSupplierRequestDTO.getUseReqBuOnly()).isTrue();
            assertThat(findSupplierRequestDTO.getSupplierSiteCodeMap()).isEqualTo(siteCodeMap);
            assertThat(findSupplierRequestDTO.getDateLastSurvayedFrom()).isNotNull();
            assertThat(findSupplierRequestDTO.getDateLastSurvayedTo()).isNotNull();
        }

        @Test
        @DisplayName("Should handle complete supplier search request for regular supplier")
        void shouldHandleCompleteSupplierSearchRequestForRegularSupplier() {
            findSupplierRequestDTO.setSupplier("REG%");
            findSupplierRequestDTO.setSupplierName("Regular%");
            findSupplierRequestDTO.setSupplierType("MANUFACTURING");
            findSupplierRequestDTO.setSrCategory("GENERAL");
            findSupplierRequestDTO.setCalibrationSupplier("F");
            findSupplierRequestDTO.setMfgOnly("N");
            findSupplierRequestDTO.setCertified("N");
            findSupplierRequestDTO.setCity("Chicago");
            findSupplierRequestDTO.setState("IL");
            findSupplierRequestDTO.setBusinessUnit("BU002");
            findSupplierRequestDTO.setSubtierType("P");
            findSupplierRequestDTO.setUseReqBuOnly(false);
            
            assertThat(findSupplierRequestDTO.getSupplier()).isEqualTo("REG%");
            assertThat(findSupplierRequestDTO.getSupplierName()).isEqualTo("Regular%");
            assertThat(findSupplierRequestDTO.getSupplierType()).isEqualTo("MANUFACTURING");
            assertThat(findSupplierRequestDTO.getSrCategory()).isEqualTo("GENERAL");
            assertThat(findSupplierRequestDTO.getCalibrationSupplier()).isEqualTo("F");
            assertThat(findSupplierRequestDTO.getMfgOnly()).isEqualTo("N");
            assertThat(findSupplierRequestDTO.getCertified()).isEqualTo("N");
            assertThat(findSupplierRequestDTO.getCity()).isEqualTo("Chicago");
            assertThat(findSupplierRequestDTO.getState()).isEqualTo("IL");
            assertThat(findSupplierRequestDTO.getBusinessUnit()).isEqualTo("BU002");
            assertThat(findSupplierRequestDTO.getSubtierType()).isEqualTo("P");
            assertThat(findSupplierRequestDTO.getUseReqBuOnly()).isFalse();
        }
    }
}