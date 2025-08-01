package com.tiptech.tipqadatamodel.enums;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.assertj.core.api.Assertions.*;

@DisplayName("SmRecordColumns Enum Tests")
class SmRecordColumnsTest {

    @Nested
    @DisplayName("Enum Value Tests")
    class EnumValueTests {

        @Test
        @DisplayName("should have correct mapping for supplier column")
        void shouldHaveCorrectMappingForSupplierColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.supplier.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_NUMBER");
        }

        @Test
        @DisplayName("should have correct mapping for siteCode column")
        void shouldHaveCorrectMappingForSiteCodeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.siteCode.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("SITE_CODE");
        }

        @Test
        @DisplayName("should have correct mapping for supplierName column")
        void shouldHaveCorrectMappingForSupplierNameColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.supplierName.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_NAME");
        }

        @Test
        @DisplayName("should have correct mapping for parentSupplierID column")
        void shouldHaveCorrectMappingForParentSupplierIDColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.parentSupplierID.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("PARENT_V_NUMBER");
        }

        @Test
        @DisplayName("should have skip date conversion flag for lastReceipt column")
        void shouldHaveSkipDateConversionFlagForLastReceiptColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.lastReceipt.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_LAST_REC");
            assertThat(mapping.get("skipDateConversion")).isEqualTo("true");
        }

        @Test
        @DisplayName("should have correct mapping for laborType column")
        void shouldHaveCorrectMappingForLaborTypeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.laborType.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_LABOR_TYPE");
        }
    }

    @Nested
    @DisplayName("Rating Columns Tests")
    class RatingColumnsTests {

        @Test
        @DisplayName("should have correct mapping for qualityRating column")
        void shouldHaveCorrectMappingForQualityRatingColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.qualityRating.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("RI_QUALITY");
        }

        @Test
        @DisplayName("should have correct mapping for deliveryRating column")
        void shouldHaveCorrectMappingForDeliveryRatingColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.deliveryRating.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("RI_DELIVERY");
        }

        @Test
        @DisplayName("should have correct mapping for priceRating column")
        void shouldHaveCorrectMappingForPriceRatingColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.priceRating.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_PRICE_RATE");
        }

        @Test
        @DisplayName("should have correct mapping for otherRating column")
        void shouldHaveCorrectMappingForOtherRatingColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.otherRating.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_OTHER_RATE");
        }
    }

    @Nested
    @DisplayName("Overall Rating Columns Tests")
    class OverallRatingColumnsTests {

        @Test
        @DisplayName("should have correct mapping for overall1Month column")
        void shouldHaveCorrectMappingForOverall1MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.overall1Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("OVERALL");
        }

        @Test
        @DisplayName("should have correct mapping for overall3Month column")
        void shouldHaveCorrectMappingForOverall3MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.overall3Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("O_3_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for overall6Month column")
        void shouldHaveCorrectMappingForOverall6MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.overall6Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("O_6_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for overall12Month column")
        void shouldHaveCorrectMappingForOverall12MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.overall12Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("O_12_MONTH");
        }
    }

    @Nested
    @DisplayName("Quality Rating Columns Tests")
    class QualityRatingColumnsTests {

        @Test
        @DisplayName("should have correct mapping for quality1Month column")
        void shouldHaveCorrectMappingForQuality1MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.quality1Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("Q_OVERALL");
        }

        @Test
        @DisplayName("should have correct mapping for quality3Month column")
        void shouldHaveCorrectMappingForQuality3MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.quality3Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("Q_3_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for quality6Month column")
        void shouldHaveCorrectMappingForQuality6MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.quality6Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("Q_6_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for quality12Month column")
        void shouldHaveCorrectMappingForQuality12MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.quality12Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(mapping.get("columnName1")).isEqualTo("Q_12_MONTH");
        }
    }

    @Nested
    @DisplayName("Delivery Rating Columns Tests")
    class DeliveryRatingColumnsTests {

        @Test
        @DisplayName("should have correct mapping for delivery1Month column")
        void shouldHaveCorrectMappingForDelivery1MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.delivery1Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE_QM");
            assertThat(mapping.get("columnName1")).isEqualTo("DELIVERY_1_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for delivery3Month column")
        void shouldHaveCorrectMappingForDelivery3MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.delivery3Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE_QM");
            assertThat(mapping.get("columnName1")).isEqualTo("DELIVERY_3_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for delivery6Month column")
        void shouldHaveCorrectMappingForDelivery6MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.delivery6Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE_QM");
            assertThat(mapping.get("columnName1")).isEqualTo("DELIVERY_6_MONTH");
        }

        @Test
        @DisplayName("should have correct mapping for delivery12Month column")
        void shouldHaveCorrectMappingForDelivery12MonthColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.delivery12Month.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_VENDOR_RATE_QM");
            assertThat(mapping.get("columnName1")).isEqualTo("DELIVERY_12_MONTH");
        }
    }

    @Nested
    @DisplayName("Date Columns Tests")
    class DateColumnsTests {

        @Test
        @DisplayName("should have skip date conversion flag for dateReceivedOnDock column")
        void shouldHaveSkipDateConversionFlagForDateReceivedOnDockColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.dateReceivedOnDock.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("DOCK_DATE");
            assertThat(mapping.get("skipDateConversion")).isEqualTo("true");
        }

        @Test
        @DisplayName("should have skip date conversion flag for dateLastSurveyed column")
        void shouldHaveSkipDateConversionFlagForDateLastSurveyedColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.dateLastSurveyed.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SURVEY");
            assertThat(mapping.get("columnName1")).isEqualTo("SURVEY_LAST");
            assertThat(mapping.get("skipDateConversion")).isEqualTo("true");
        }
    }

    @Nested
    @DisplayName("Business Information Columns Tests")
    class BusinessInformationColumnsTests {

        @Test
        @DisplayName("should have correct mapping for businessUnit column")
        void shouldHaveCorrectMappingForBusinessUnitColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.businessUnit.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("BUSINESS_UNIT");
        }

        @Test
        @DisplayName("should have correct mapping for businessCode column")
        void shouldHaveCorrectMappingForBusinessCodeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.businessCode.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_BUSS_CODE");
        }

        @Test
        @DisplayName("should have correct mapping for srCategory column")
        void shouldHaveCorrectMappingForSrCategoryColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.srCategory.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("SR_CATEGORY");
        }
    }

    @Nested
    @DisplayName("Contact Information Columns Tests")
    class ContactInformationColumnsTests {

        @Test
        @DisplayName("should have correct mapping for qualityContact column")
        void shouldHaveCorrectMappingForQualityContactColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.qualityContact.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("CONTACT1");
        }

        @Test
        @DisplayName("should have correct mapping for qualityContactPhone column")
        void shouldHaveCorrectMappingForQualityContactPhoneColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.qualityContactPhone.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("CONTACT1_PHONE");
        }

        @Test
        @DisplayName("should have correct mapping for qualityContactEmail column")
        void shouldHaveCorrectMappingForQualityContactEmailColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.qualityContactEmail.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("CONTACT1_EMAIL");
        }
    }

    @Nested
    @DisplayName("Financial Columns Tests")
    class FinancialColumnsTests {

        @Test
        @DisplayName("should have correct mapping for poYearToDate column")
        void shouldHaveCorrectMappingForPoYearToDateColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.poYearToDate.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("PO_YR_TO_DATE_AMT");
        }

        @Test
        @DisplayName("should have correct mapping for previousYearPOTotal column")
        void shouldHaveCorrectMappingForPreviousYearPOTotalColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.previousYearPOTotal.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("PREVS_YR_PO_TOTAL_AMT");
        }

        @Test
        @DisplayName("should have correct mapping for perGoal column")
        void shouldHaveCorrectMappingForPerGoalColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.perGoal.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_PERCENT_GOAL");
        }

        @Test
        @DisplayName("should have correct mapping for numericGoal column")
        void shouldHaveCorrectMappingForNumericGoalColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.numericGoal.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_NUMBER_GOAL");
        }
    }

    @Nested
    @DisplayName("Static Method Tests")
    class StaticMethodTests {

        @Test
        @DisplayName("should create map with all enum values")
        void shouldCreateMapWithAllEnumValues() {
            // When
            Map<String, Map<String, String>> result = SmRecordColumns.toMap();

            // Then
            assertThat(result).isNotNull();
            assertThat(result).isNotEmpty();
            
            // Check that all enum values are included
            assertThat(result.keySet()).containsExactlyInAnyOrder(
                "supplier", "siteCode", "supplierName", "parentSupplierID", "lastReceipt",
                "laborType", "qualityRating", "deliveryRating", "priceRating", "otherRating",
                "overall1Month", "overall3Month", "overall6Month", "overall12Month",
                "quality1Month", "quality3Month", "quality6Month", "quality12Month",
                "delivery1Month", "delivery3Month", "delivery6Month", "delivery12Month",
                "perGoal", "numericGoal", "supplierType", "dateReceivedOnDock",
                "lastMonthRated", "lastYearRated", "previousYearPOTotal", "appliesToFRACAS",
                "supplierLimitedToToolManufacturing", "businessUnit", "businessCode",
                "srCategory", "poYearToDate", "entidLdDoDaac", "entidUnDuns", "entidDCageCode",
                "dateLastSurveyed", "printGroup", "qualityContact", "qualityContactPhone",
                "qualityContactEmail", "commodityCode", "hostLastImportDate"
            );
        }

        @Test
        @DisplayName("should return correct mapping for supplier in toMap result")
        void shouldReturnCorrectMappingForSupplierInToMapResult() {
            // When
            Map<String, Map<String, String>> result = SmRecordColumns.toMap();

            // Then
            Map<String, String> supplierMapping = result.get("supplier");
            assertThat(supplierMapping).isNotNull();
            assertThat(supplierMapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(supplierMapping.get("columnName1")).isEqualTo("V_NUMBER");
        }

        @Test
        @DisplayName("should return correct mapping for qualityRating in toMap result")
        void shouldReturnCorrectMappingForQualityRatingInToMapResult() {
            // When
            Map<String, Map<String, String>> result = SmRecordColumns.toMap();

            // Then
            Map<String, String> qualityRatingMapping = result.get("qualityRating");
            assertThat(qualityRatingMapping).isNotNull();
            assertThat(qualityRatingMapping.get("dbName")).isEqualTo("SR_VENDOR_RATE");
            assertThat(qualityRatingMapping.get("columnName1")).isEqualTo("RI_QUALITY");
        }

        @Test
        @DisplayName("should preserve skipDateConversion flags in toMap result")
        void shouldPreserveSkipDateConversionFlagsInToMapResult() {
            // When
            Map<String, Map<String, String>> result = SmRecordColumns.toMap();

            // Then
            Map<String, String> lastReceiptMapping = result.get("lastReceipt");
            assertThat(lastReceiptMapping.get("skipDateConversion")).isEqualTo("true");
            
            Map<String, String> dateReceivedOnDockMapping = result.get("dateReceivedOnDock");
            assertThat(dateReceivedOnDockMapping.get("skipDateConversion")).isEqualTo("true");
            
            Map<String, String> dateLastSurveyedMapping = result.get("dateLastSurveyed");
            assertThat(dateLastSurveyedMapping.get("skipDateConversion")).isEqualTo("true");
        }
    }

    @Nested
    @DisplayName("Entity ID Columns Tests")
    class EntityIdColumnsTests {

        @Test
        @DisplayName("should have correct mapping for entidLdDoDaac column")
        void shouldHaveCorrectMappingForEntidLdDoDaacColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.entidLdDoDaac.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("ENTID_LD_DO_DAAC");
        }

        @Test
        @DisplayName("should have correct mapping for entidUnDuns column")
        void shouldHaveCorrectMappingForEntidUnDunsColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.entidUnDuns.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("ENTID_UN_DUNS");
        }

        @Test
        @DisplayName("should have correct mapping for entidDCageCode column")
        void shouldHaveCorrectMappingForEntidDCageCodeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.entidDCageCode.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_SITES");
            assertThat(mapping.get("columnName1")).isEqualTo("ENTID_D_CAGE_CODE");
        }
    }

    @Nested
    @DisplayName("Miscellaneous Columns Tests")
    class MiscellaneousColumnsTests {

        @Test
        @DisplayName("should have correct mapping for supplierType column")
        void shouldHaveCorrectMappingForSupplierTypeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.supplierType.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("V_TYPE");
        }

        @Test
        @DisplayName("should have correct mapping for appliesToFRACAS column")
        void shouldHaveCorrectMappingForAppliesToFRACASColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.appliesToFRACAS.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("APPLIES_TO_FRACAS");
        }

        @Test
        @DisplayName("should have correct mapping for supplierLimitedToToolManufacturing column")
        void shouldHaveCorrectMappingForSupplierLimitedToToolManufacturingColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.supplierLimitedToToolManufacturing.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("TOOL_MFG_ONLY");
        }

        @Test
        @DisplayName("should have correct mapping for printGroup column")
        void shouldHaveCorrectMappingForPrintGroupColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.printGroup.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR_REPORT_SETUP");
            assertThat(mapping.get("columnName1")).isEqualTo("LETTER_GROUP");
        }

        @Test
        @DisplayName("should have correct mapping for commodityCode column")
        void shouldHaveCorrectMappingForCommodityCodeColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.commodityCode.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("SR_COMMODITY_STATUS");
            assertThat(mapping.get("columnName1")).isEqualTo("COMM_REF_NUM");
        }

        @Test
        @DisplayName("should have correct mapping for hostLastImportDate column")
        void shouldHaveCorrectMappingForHostLastImportDateColumn() {
            // When
            Map<String, String> mapping = SmRecordColumns.hostLastImportDate.getSmRecordListColumnIndicator();

            // Then
            assertThat(mapping).isNotNull();
            assertThat(mapping.get("dbName")).isEqualTo("G_VENDOR");
            assertThat(mapping.get("columnName1")).isEqualTo("HOST_LAST_IMPORT_DATE");
        }
    }
}