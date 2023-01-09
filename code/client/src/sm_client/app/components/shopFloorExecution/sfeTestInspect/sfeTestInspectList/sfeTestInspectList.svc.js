// LINT_TAG 6A2C8D7F3BF4FCC7D973CC0880A291A8A94E61011B5E8900436C8481877EAF3E
'use strict';
import $log from 'hlog';

class sfeTestInspectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTestInspectionListing(parms) {
        return this.dataService.getTestInspectList(parms).then(result => result.data);
    }

    getTestInspectListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER,
                // visible: isSerailized
            }, {
                "alignment": "center",
                "dataField": 'snsn',
                "caption":   lang.SEQUENCE_NUMBER,
            }, {
                "alignment": "center",
                "dataField": 'dateCodeQuantity',
                "caption":   lang.INSPECTION_QTY,
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QTY,
            }, {
                "alignment": "center",
                "dataField": 'defectnum',
                "caption":   lang.DEFECT_CODE,
            }, {
                "alignment": "center",
                "dataField": 'retestInsp',
                "caption":   lang.REINSPECTION,
                "dataType":  'boolean'
            }, {
                "alignment": "center",
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE,
            }, {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang.OPERATION
            }, {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            }, {
                "alignment": "center",
                "dataField": 'opdatetime',
                "caption":   lang.DATE_COMPLETED,
                "dataType":  "datetime",
            }, {
                "alignment": "center",
                "dataField": 'operator',
                "caption":   lang.COMPLETED_BY
            }
        ];
    }

    static factory(dataService) {
        return new sfeTestInspectListService(dataService);
    }
}

sfeTestInspectListService.factory.$inject = [ 'dataService' ];
export default sfeTestInspectListService;
