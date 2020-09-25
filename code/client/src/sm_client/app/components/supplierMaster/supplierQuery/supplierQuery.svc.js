// LINT_TAG 4099919AAB4573EFC89774E51BB3EEAB91A81A81CB88D4CA08271454D16C144
'use strict';
import $log from 'hlog';

class supplierQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierQueryGridColumnsF(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "caption":   lang.SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierID',
                "caption":   lang.PARENT_SUPPLIER_ID
            },
            {
                "alignment": 'center',
                "dataField": 'lastReceipt',
                "caption":   lang.LAST_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityRating',
                "caption":   lang.QUALITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'deliveryRating',
                "caption":   lang.DELIVERY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'priceRating',
                "caption":   lang.PRICE_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'otherRating',
                "caption":   lang.OTHER_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'perGoal',
                "caption":   lang.PER_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'numericGoal',
                "caption":   lang.NUMERIC_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "caption":   lang.SUPPLIER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceivedOnDock',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED_ON_DOCK
            },
            {
                "alignment": 'center',
                "dataField": 'lastMonthRated',
                "caption":   lang.LAST_MONTH_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'lastYearRated',
                "caption":   lang.LAST_YEAR_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'previousYearPOTotal',
                "caption":   lang.PREVIOUS_YEAR_PO_TOTAL
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFRACAS',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContact',
                "caption":   lang.QUALITY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContactPhone',
                "caption":   lang.QUALITY_CONTACT_PHONE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContactEmail',
                "caption":   lang.QUALITY_CONTACT_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierLimitedToToolManufacturing',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING
            },
            {
                "alignment": 'center',
                "dataField": 'dateLastSurveyed',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_SURVEYED
            },
            {
                "alignment": 'center',
                "dataField": 'dateSurveyDue',
                "dataType":  'date',
                "caption":   lang.DATE_SURVEY_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'surveyType',
                "caption":   lang.SURVEY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'surveyApprovedClass',
                "caption":   lang.SURVEY_APPROVED_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'surveyRequired',
                "caption":   lang.SURVEY_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'surveyBy',
                "caption":   lang.SURVEY_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateFollowupDue',
                "dataType":  'date',
                "caption":   lang.DATE_FOLLOWUP_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'ratingLetterContactFirstName',
                "caption":   lang.RATING_LETTER_CONTACT_FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ratingLetterContactLastName',
                "caption":   lang.RATING_LETTER_CONTACT_LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "caption":   lang.PRINT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'businessCode',
                "caption":   lang.BUSINESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang.SR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'mrp_Status',
                "caption":   lang.MRP_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poYearToDate',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "caption":   lang.SM_SUBTIER_TYPE
            }
        ];
        return columns;
    }
    getSupplierQueryGridColumnsT(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "caption":   lang.SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierID',
                "caption":   lang.PARENT_SUPPLIER_ID
            },
            {
                "alignment": 'center',
                "dataField": 'lastReceipt',
                "caption":   lang.LAST_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityRating',
                "caption":   lang.QUALITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'deliveryRating',
                "caption":   lang.DELIVERY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'priceRating',
                "caption":   lang.PRICE_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'otherRating',
                "caption":   lang.OTHER_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'perGoal',
                "caption":   lang.PER_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'numericGoal',
                "caption":   lang.NUMERIC_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "caption":   lang.SUPPLIER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceivedOnDock',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED_ON_DOCK
            },
            {
                "alignment": 'center',
                "dataField": 'lastMonthRated',
                "caption":   lang.LAST_MONTH_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'lastYearRated',
                "caption":   lang.LAST_YEAR_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'previousYearPOTotal',
                "caption":   lang.PREVIOUS_YEAR_PO_TOTAL
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFRACAS',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'supplierLimitedToToolManufacturing',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'businessCode',
                "caption":   lang.BUSINESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang.SR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'mrp_Status',
                "caption":   lang.MRP_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poYearToDate',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'entidLdDoDaac',
                "caption":   lang.ENTID_LD_DO_DAAC
            },
            {
                "alignment": 'center',
                "dataField": 'entidUnDuns',
                "caption":   lang.ENTID_UN_DUNS
            },
            {
                "alignment": 'center',
                "dataField": 'entidDCageCode',
                "caption":   lang.ENTID_D_CAGE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateLastSurveyed',
                "caption":   lang.DATE_LAST_SURVEYED
            }
        ];
        return columns;
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode":       data.siteCode,
            "businessUnit":   userData.businessUnit,
            "loginId":        userData.loginId,
            "isCaViewOnly":   data.isCaViewOnly
        };
        return this.dataService.getSMRecord(request).then(result => result.data);
    }

    getSupplierListData(query) {
        return this.dataService.getSupplierListData(query).then(result => result.data);
    }

    getSupplierBySiteCode(request) {
        return this.dataService.getSupplierBySiteCode(request).then(result => result.data);
    }

    saveUserSavedQuery(request) {
        return this.dataService.saveUserSavedQuery(request).then(result => result.data);
    }

    getUserSavedQueries(params) {
        return this.dataService.getUserSavedQueries(params).then(result => result.data);
    }

    deleteUserSavedQuery(params) {
        return this.dataService.deleteUserSavedQuery(params).then(result => result.data);
    }

    static factory(dataService) {
        return new supplierQueryService(dataService);
    }
}

supplierQueryService.factory.$inject = [ 'dataService' ];
//supplierQueryService.factory.$inject = ['suppliermasterdomain'];
export default supplierQueryService;
