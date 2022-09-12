// LINT_TAG EEC1DAE289DCF2EF8CB810F475E9DCC69BC9B7BC5D3196190E9CBA64849B841A
'use strict';

class SpcPastResultsListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'sessionSn',
                "caption":   lang.SPC_SESSION
            },
            {
                "alignment": 'center',
                "dataField": 'machine',
                "caption":   lang.MACHINE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'employee',
                "caption":   lang.EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'employeeName',
                "caption":   lang.EMPLOYEE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'sessionDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_SESSION
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.CRITERIA_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'xlcl',
                "caption":   lang.X_BAR_LOWER_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'xucl',
                "caption":   lang.X_BAR_UPPER_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'rlcl',
                "caption":   lang.RANGE_LOWER_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'rucl',
                "caption":   lang.RANGE_UPPER_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            // {
            //     alignment: 'center',
            //     dataField: 'chartType',
            //     caption: lang.CHART_STYLE
            // }
        ];

        return columns;
    }

    static factory(dataService) {
        return new SpcPastResultsListService(dataService);
    }
}

SpcPastResultsListService.factory.$inject = [ 'dataService' ];
export default SpcPastResultsListService;
