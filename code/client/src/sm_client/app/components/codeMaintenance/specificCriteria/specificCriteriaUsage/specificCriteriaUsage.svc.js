// LINT_TAG 5224E674259DFE62F771A5DF436B247FDB81B7577E1E96B97F5FB504D17182F9
'use strict';

class specificCriteriaUsageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpCriteriaUsageList(request) {
        return this.dataService.getIpCriteriaUsageList(request).then(result => result.data);
    }

    getCritUsageListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ipsn',
                "caption":   lang.IPSN
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  "datetime",
                "caption":   lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang.DATE_INSP_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];

        return columns;
    }

    static factory ( dataService ) {
        return new specificCriteriaUsageService( dataService );
    }
}

specificCriteriaUsageService.factory.$inject = [ 'dataService' ];
export default specificCriteriaUsageService;
