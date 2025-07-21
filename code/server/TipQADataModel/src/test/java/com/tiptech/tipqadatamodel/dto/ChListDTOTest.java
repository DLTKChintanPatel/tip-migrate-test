package com.tiptech.tipqadatamodel.dto;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.sql.Date;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@ExtendWith(MockitoExtension.class)
@DisplayName("ChListDTO Tests")
class ChListDTOTest {

    private ChListDTO chListDTO;

    @BeforeEach
    void setUp() {
        chListDTO = new ChListDTO();
    }

    @Nested
    @DisplayName("Pagination-Related Fields Tests")
    class PaginationRelatedFieldsTests {

        @Test
        @DisplayName("Should set and get composite key correctly")
        void shouldSetAndGetCompositeKeyCorrectly() {
            String compositeKey = "123456|789012|345678";
            
            chListDTO.setCompositeKey(compositeKey);
            
            assertThat(chListDTO.getCompositeKey()).isEqualTo(compositeKey);
        }

        @Test
        @DisplayName("Should handle null composite key")
        void shouldHandleNullCompositeKey() {
            chListDTO.setCompositeKey(null);
            
            assertThat(chListDTO.getCompositeKey()).isNull();
        }

        @Test
        @DisplayName("Should set and get view-only flag correctly")
        void shouldSetAndGetViewOnlyFlagCorrectly() {
            chListDTO.setIsChViewOnly(true);
            
            assertThat(chListDTO.getIsChViewOnly()).isTrue();
            
            chListDTO.setIsChViewOnly(false);
            
            assertThat(chListDTO.getIsChViewOnly()).isFalse();
        }

        @Test
        @DisplayName("Should handle null view-only flag")
        void shouldHandleNullViewOnlyFlag() {
            chListDTO.setIsChViewOnly(null);
            
            assertThat(chListDTO.getIsChViewOnly()).isNull();
        }
    }

    @Nested
    @DisplayName("Additional Fields Tests")
    class AdditionalFieldsTests {

        @Test
        @DisplayName("Should set and get additional fields correctly")
        void shouldSetAndGetAdditionalFieldsCorrectly() {
            List<CustomDataDTO> additionalFields = createTestCustomDataList();
            
            chListDTO.setAdditionalFields(additionalFields);
            
            assertThat(chListDTO.getAdditionalFields()).isEqualTo(additionalFields);
            assertThat(chListDTO.getAdditionalFields()).hasSize(2);
        }

        @Test
        @DisplayName("Should handle empty additional fields list")
        void shouldHandleEmptyAdditionalFieldsList() {
            List<CustomDataDTO> emptyList = new ArrayList<>();
            
            chListDTO.setAdditionalFields(emptyList);
            
            assertThat(chListDTO.getAdditionalFields()).isEmpty();
        }

        @Test
        @DisplayName("Should handle null additional fields")
        void shouldHandleNullAdditionalFields() {
            chListDTO.setAdditionalFields(null);
            
            assertThat(chListDTO.getAdditionalFields()).isNull();
        }

        private List<CustomDataDTO> createTestCustomDataList() {
            List<CustomDataDTO> customData = new ArrayList<>();
            
            CustomDataDTO field1 = new CustomDataDTO();
            field1.setName("CUSTOM_FIELD_1");
            field1.setCustomValue("Test Value 1");
            customData.add(field1);
            
            CustomDataDTO field2 = new CustomDataDTO();
            field2.setName("CUSTOM_FIELD_2");
            field2.setCustomValue("Test Value 2");
            customData.add(field2);
            
            return customData;
        }
    }

    @Nested
    @DisplayName("Core CH Fields Tests")
    class CoreChFieldsTests {

        @Test
        @DisplayName("Should set and get author name correctly")
        void shouldSetAndGetAuthorNameCorrectly() {
            String authorName = "John Doe";
            
            chListDTO.setAuthorName(authorName);
            
            assertThat(chListDTO.getAuthorName()).isEqualTo(authorName);
        }

        @Test
        @DisplayName("Should set and get assigned to name correctly")
        void shouldSetAndGetAssignedToNameCorrectly() {
            String assignedToName = "Jane Smith";
            
            chListDTO.setAssignedToName(assignedToName);
            
            assertThat(chListDTO.getAssignedToName()).isEqualTo(assignedToName);
        }

        @Test
        @DisplayName("Should set and get part number correctly")
        void shouldSetAndGetPartNumberCorrectly() {
            String partNumber = "PN123456";
            
            chListDTO.setPartNumber(partNumber);
            
            assertThat(chListDTO.getPartNumber()).isEqualTo(partNumber);
        }

        @Test
        @DisplayName("Should set and get proprietary flag correctly")
        void shouldSetAndGetProprietaryFlagCorrectly() {
            String proprietary = "T";
            
            chListDTO.setProprietary(proprietary);
            
            assertThat(chListDTO.getProprietary()).isEqualTo(proprietary);
        }

        @Test
        @DisplayName("Should set and get country code correctly")
        void shouldSetAndGetCountryCodeCorrectly() {
            String countryCode = "US";
            
            chListDTO.setCountryCode(countryCode);
            
            assertThat(chListDTO.getCountryCode()).isEqualTo(countryCode);
        }

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"   ", "\t", "\n"})
        @DisplayName("Should handle null and empty string values")
        void shouldHandleNullAndEmptyStringValues(String value) {
            chListDTO.setAuthorName(value);
            chListDTO.setAssignedToName(value);
            chListDTO.setPartNumber(value);
            chListDTO.setProprietary(value);
            chListDTO.setCountryCode(value);
            
            assertThat(chListDTO.getAuthorName()).isEqualTo(value);
            assertThat(chListDTO.getAssignedToName()).isEqualTo(value);
            assertThat(chListDTO.getPartNumber()).isEqualTo(value);
            assertThat(chListDTO.getProprietary()).isEqualTo(value);
            assertThat(chListDTO.getCountryCode()).isEqualTo(value);
        }
    }

    @Nested
    @DisplayName("Inherited Fields Tests")
    class InheritedFieldsTests {

        @Test
        @DisplayName("Should inherit ChIdentification properties correctly")
        void shouldInheritChIdentificationPropertiesCorrectly() {
            // Test setting inherited properties from ChIdentification
            chListDTO.setChsn(12345L);
            chListDTO.setChnumber("CH001");
            chListDTO.setChType("COMPLAINT");
            chListDTO.setChStatus("ACTIVE");
            chListDTO.setBusinessUnit("TEST_BU");
            chListDTO.setCustomerNumber("CUST001");
            
            assertThat(chListDTO.getChsn()).isEqualTo(12345L);
            assertThat(chListDTO.getChnumber()).isEqualTo("CH001");
            assertThat(chListDTO.getChType()).isEqualTo("COMPLAINT");
            assertThat(chListDTO.getChStatus()).isEqualTo("ACTIVE");
            assertThat(chListDTO.getBusinessUnit()).isEqualTo("TEST_BU");
            assertThat(chListDTO.getCustomerNumber()).isEqualTo("CUST001");
        }

        @Test
        @DisplayName("Should handle date fields correctly")
        void shouldHandleDateFieldsCorrectly() {
            Date testDate = Date.valueOf(LocalDate.of(2023, 12, 25));
            
            chListDTO.setChDateCreat(testDate);
            chListDTO.setChDateAware(testDate);
            
            assertThat(chListDTO.getChDateCreat()).isEqualTo(testDate);
            assertThat(chListDTO.getChDateAware()).isEqualTo(testDate);
        }

        @Test
        @DisplayName("Should handle numeric fields correctly")
        void shouldHandleNumericFieldsCorrectly() {
            BigDecimal lotQty = new BigDecimal("100.50");
            BigDecimal qtyComplaint = new BigDecimal("5.25");
            
            chListDTO.setChLotQty(lotQty);
            chListDTO.setChQtyCh(qtyComplaint);
            
            assertThat(chListDTO.getChLotQty()).isEqualByComparingTo(lotQty);
            assertThat(chListDTO.getChQtyCh()).isEqualByComparingTo(qtyComplaint);
        }
    }

    @Nested
    @DisplayName("Data Integrity Tests")
    class DataIntegrityTests {

        @Test
        @DisplayName("Should maintain data consistency during pagination mapping")
        void shouldMaintainDataConsistencyDuringPaginationMapping() {
            // Simulate data mapping from query result to DTO
            populateChListDTOWithSampleData();
            
            // Verify all fields are set correctly
            assertThat(chListDTO.getChsn()).isEqualTo(12345L);
            assertThat(chListDTO.getChnumber()).isEqualTo("CH001");
            assertThat(chListDTO.getChType()).isEqualTo("COMPLAINT");
            assertThat(chListDTO.getChStatus()).isEqualTo("ACTIVE");
            assertThat(chListDTO.getAuthorName()).isEqualTo("John Doe");
            assertThat(chListDTO.getPartNumber()).isEqualTo("PN123456");
            assertThat(chListDTO.getIsChViewOnly()).isFalse();
            assertThat(chListDTO.getCompositeKey()).isEqualTo("123456|789012");
        }

        @Test
        @DisplayName("Should handle complex composite key scenarios")
        void shouldHandleComplexCompositeKeyScenarios() {
            // Test various composite key formats
            String simpleKey = "123456";
            String doubleKey = "123456|789012";
            String tripleKey = "123456|789012|345678";
            String complexKey = "CH_ID:123456|PROD_ID:789012|APPR_ID:345678|CUSTOM_ID:999999";
            
            chListDTO.setCompositeKey(simpleKey);
            assertThat(chListDTO.getCompositeKey()).isEqualTo(simpleKey);
            
            chListDTO.setCompositeKey(doubleKey);
            assertThat(chListDTO.getCompositeKey()).isEqualTo(doubleKey);
            
            chListDTO.setCompositeKey(tripleKey);
            assertThat(chListDTO.getCompositeKey()).isEqualTo(tripleKey);
            
            chListDTO.setCompositeKey(complexKey);
            assertThat(chListDTO.getCompositeKey()).isEqualTo(complexKey);
        }

        @Test
        @DisplayName("Should handle large datasets efficiently")
        void shouldHandleLargeDatasetsEfficiently() {
            // Test with large custom data list
            List<CustomDataDTO> largeCustomDataList = new ArrayList<>();
            for (int i = 1; i <= 100; i++) {
                CustomDataDTO customData = new CustomDataDTO();
                customData.setName("FIELD_" + i);
                customData.setCustomValue("Value " + i);
                largeCustomDataList.add(customData);
            }
            
            chListDTO.setAdditionalFields(largeCustomDataList);
            
            assertThat(chListDTO.getAdditionalFields()).hasSize(100);
            assertThat(chListDTO.getAdditionalFields().get(0).getName()).isEqualTo("FIELD_1");
            assertThat(chListDTO.getAdditionalFields().get(99).getName()).isEqualTo("FIELD_100");
        }

        private void populateChListDTOWithSampleData() {
            chListDTO.setChsn(12345L);
            chListDTO.setChnumber("CH001");
            chListDTO.setChType("COMPLAINT");
            chListDTO.setChStatus("ACTIVE");
            chListDTO.setBusinessUnit("TEST_BU");
            chListDTO.setCustomerNumber("CUST001");
            chListDTO.setAuthorName("John Doe");
            chListDTO.setAssignedToName("Jane Smith");
            chListDTO.setPartNumber("PN123456");
            chListDTO.setProprietary("F");
            chListDTO.setCountryCode("US");
            chListDTO.setIsChViewOnly(false);
            chListDTO.setCompositeKey("123456|789012");
            
            List<CustomDataDTO> customFields = new ArrayList<>();
            CustomDataDTO field1 = new CustomDataDTO();
            field1.setName("PRIORITY");
            field1.setCustomValue("HIGH");
            customFields.add(field1);
            chListDTO.setAdditionalFields(customFields);
        }
    }

    @Nested
    @DisplayName("Business Logic Validation Tests")
    class BusinessLogicValidationTests {

        @Test
        @DisplayName("Should support view-only logic for restricted CH types")
        void shouldSupportViewOnlyLogicForRestrictedChTypes() {
            // Test scenario where CH type is viewable but not editable
            chListDTO.setChType("RESTRICTED_TYPE");
            chListDTO.setIsChViewOnly(true);
            
            assertThat(chListDTO.getChType()).isEqualTo("RESTRICTED_TYPE");
            assertThat(chListDTO.getIsChViewOnly()).isTrue();
        }

        @Test
        @DisplayName("Should support proprietary and export control logic")
        void shouldSupportProprietaryAndExportControlLogic() {
            chListDTO.setProprietary("T");
            chListDTO.setCountryCode("CA");
            chListDTO.setPartNumber("RESTRICTED_PART");
            
            // These fields would be used by pagination logic for export restrictions
            assertThat(chListDTO.getProprietary()).isEqualTo("T");
            assertThat(chListDTO.getCountryCode()).isEqualTo("CA");
            assertThat(chListDTO.getPartNumber()).isEqualTo("RESTRICTED_PART");
        }

        @Test
        @DisplayName("Should support sorting and filtering requirements")
        void shouldSupportSortingAndFilteringRequirements() {
            Date creationDate = Date.valueOf(LocalDate.of(2023, 12, 25));
            Date awareDate = Date.valueOf(LocalDate.of(2023, 12, 26));
            
            chListDTO.setChDateCreat(creationDate);
            chListDTO.setChDateAware(awareDate);
            chListDTO.setChSummary("Test complaint summary for filtering");
            
            // These fields are commonly used in sorting and filtering operations
            assertThat(chListDTO.getChDateCreat()).isEqualTo(creationDate);
            assertThat(chListDTO.getChDateAware()).isEqualTo(awareDate);
            assertThat(chListDTO.getChSummary()).contains("filtering");
        }
    }
}