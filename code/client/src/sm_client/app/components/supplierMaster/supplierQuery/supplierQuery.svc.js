// LINT_TAG F9D49539644062CBA42F0CF46912C6D82F06BE0D5F7EDF2CC58CCB147973BC7E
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
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierID',
                "dataType":  'string',
                "caption":   lang.PARENT_SUPPLIER_ID
            },
            {
                "alignment": 'center',
                "dataField": 'lastReceipt',
                "dataType":  'date',
                "caption":   lang.LAST_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "dataType":  'string',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityRating',
                "dataType":  'string',
                "caption":   lang.QUALITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'deliveryRating',
                "dataType":  'string',
                "caption":   lang.DELIVERY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'priceRating',
                "dataType":  'string',
                "caption":   lang.PRICE_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'otherRating',
                "dataType":  'string',
                "caption":   lang.OTHER_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'perGoal',
                "dataType":  'number',
                "caption":   lang.PER_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'numericGoal',
                "dataType":  'number',
                "caption":   lang.NUMERIC_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.LAST_MONTH_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'lastYearRated',
                "dataType":  'number',
                "caption":   lang.LAST_YEAR_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'previousYearPOTotal',
                "dataType":  'number',
                "caption":   lang.PREVIOUS_YEAR_PO_TOTAL
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFRACAS',
                "dataType":  'string',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContact',
                "dataType":  'string',
                "caption":   lang.QUALITY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContactPhone',
                "dataType":  'string',
                "caption":   lang.QUALITY_CONTACT_PHONE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityContactEmail',
                "dataType":  'string',
                "caption":   lang.QUALITY_CONTACT_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierLimitedToToolManufacturing',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.SURVEY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'surveyApprovedClass',
                "dataType":  'string',
                "caption":   lang.SURVEY_APPROVED_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'surveyRequired',
                "dataType":  'string',
                "caption":   lang.SURVEY_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'surveyBy',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.RATING_LETTER_CONTACT_FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ratingLetterContactLastName',
                "dataType":  'string',
                "caption":   lang.RATING_LETTER_CONTACT_LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "dataType":  'string',
                "caption":   lang.PRINT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'businessCode',
                "dataType":  'string',
                "caption":   lang.BUSINESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "dataType":  'string',
                "caption":   lang.SR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'mrp_Status',
                "dataType":  'string',
                "caption":   lang.MRP_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poYearToDate',
                "dataType":  'number',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierID',
                "dataType":  'string',
                "caption":   lang.PARENT_SUPPLIER_ID
            },
            {
                "alignment": 'center',
                "dataField": 'lastReceipt',
                "dataType":  'date',
                "caption":   lang.LAST_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "dataType":  'string',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'qualityRating',
                "dataType":  'string',
                "caption":   lang.QUALITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'deliveryRating',
                "dataType":  'string',
                "caption":   lang.DELIVERY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'priceRating',
                "dataType":  'string',
                "caption":   lang.PRICE_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'otherRating',
                "dataType":  'string',
                "caption":   lang.OTHER_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "dataType":  'number',
                "caption":   lang.OVERALL_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "dataType":  'number',
                "caption":   lang.QUALITY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_1_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_3_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_6_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "dataType":  'number',
                "caption":   lang.DELIVERY_12_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'perGoal',
                "dataType":  'number',
                "caption":   lang.PER_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'numericGoal',
                "dataType":  'number',
                "caption":   lang.NUMERIC_GOAL
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "dataType":  'string',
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
                "dataType":  'number',
                "caption":   lang.LAST_MONTH_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'lastYearRated',
                "dataType":  'number',
                "caption":   lang.LAST_YEAR_RATED
            },
            {
                "alignment": 'center',
                "dataField": 'previousYearPOTotal',
                "dataType":  'number',
                "caption":   lang.PREVIOUS_YEAR_PO_TOTAL
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFRACAS',
                "dataType":  'string',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'supplierLimitedToToolManufacturing',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'businessCode',
                "dataType":  'string',
                "caption":   lang.BUSINESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "dataType":  'string',
                "caption":   lang.SR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'mrp_Status',
                "dataType":  'string',
                "caption":   lang.MRP_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poYearToDate',
                "dataType":  'string',
                "caption":   lang.PO_YEAR_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'entidLdDoDaac',
                "dataType":  'string',
                "caption":   lang.ENTID_LD_DO_DAAC
            },
            {
                "alignment": 'center',
                "dataField": 'entidUnDuns',
                "dataType":  'string',
                "caption":   lang.ENTID_UN_DUNS
            },
            {
                "alignment": 'center',
                "dataField": 'entidDCageCode',
                "dataType":  'string',
                "caption":   lang.ENTID_D_CAGE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateLastSurveyed',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_SURVEYED
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "dataType":  'string',
                "caption":   lang.PRINT_GROUP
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
