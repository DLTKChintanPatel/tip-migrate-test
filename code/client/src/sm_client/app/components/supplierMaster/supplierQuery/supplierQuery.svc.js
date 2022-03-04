// LINT_TAG 1D4B698FCD1AC9EF92BDD621F9ABF98E1B67C43C06321B8A74A2E882694E50AD
'use strict';
import $log from 'hlog';

class supplierQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierQueryGridColumnsT(lang, siteManaged) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment":           'center',
                "dataField":           'siteCode',
                "dataType":            'string',
                "caption":             lang.SITE_CODE,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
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
                "alignment":           'center',
                "dataField":           'entidLdDoDaac',
                "dataType":            'string',
                "caption":             lang.ENTID_LD_DO_DAAC,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
            },
            {
                "alignment":           'center',
                "dataField":           'entidUnDuns',
                "dataType":            'string',
                "caption":             lang.ENTID_UN_DUNS,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
            },
            {
                "alignment":           'center',
                "dataField":           'entidDCageCode',
                "dataType":            'string',
                "caption":             lang.ENTID_D_CAGE_CODE,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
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
            },
            {
                "alignment":           'center',
                "dataField":           'qualityContact',
                "dataType":            'string',
                "caption":             lang.QUALITY_CONTACT,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
            },
            {
                "alignment":           'center',
                "dataField":           'qualityContactPhone',
                "dataType":            'string',
                "caption":             lang.QUALITY_CONTACT_PHONE,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
            },
            {
                "alignment":           'center',
                "dataField":           'qualityContactEmail',
                "dataType":            'string',
                "caption":             lang.QUALITY_CONTACT_EMAIL,
                "visible":             siteManaged,
                "showInColumnChooser": siteManaged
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
