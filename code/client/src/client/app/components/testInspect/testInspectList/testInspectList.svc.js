'use strict';

import $log from 'hlog';

class testInspectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTestInspectionListing(parms) {
        if (!parms.workOrder){
            parms.workOrder = parms.orderNum;
        }
        if (!parms.operationCode){
            parms.operationCode = parms.operation;
        }
        if (!parms.stepOrderSub){
            parms.stepOrderSub = parms.subStepOrder;
        }
        return this.dataService.getTestInspectList(parms).then(result => result.data);
    }
    getTestInspectListColumns(isSerailized) {
        return [
            {
                alignment: "center",
                dataField: 'serialnum',
                caption: 'Serial Number',
                visible: isSerailized
            }, {
                alignment: "center",
                dataField: 'snsn',
                caption: 'Sequence Number'
            }, {
                alignment: "center",
                dataField: 'dateCodeQuantity',
                caption: 'lineQty'
            }, {
                alignment: "center",
                dataField: 'defectQty',
                caption: 'Defect Quantity'
            }, {
                alignment: "center",
                dataField: 'defectnum',
                caption: 'Defect Code',
            }, {
                alignment: "center",
                dataField: 'retestInsp',
                caption: 'Reinspection'
            }, {
                alignment: "center",
                dataField: 'operation',
                caption: 'Operation Code'
            }, {
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Operation'
            }, {
                alignment: "center",
                dataField: 'stepOrderSub',
                caption: 'Sub Step Order'
            }, {
                alignment: "center",
                dataField: 'opdatetime',
                caption: 'Date Completed',
                dataType: 'string'
            }, {
                alignment: "center",
                dataField: 'operator',
                caption: 'Completed By'
            }
        ];
    }

    static factory(dataService) {
        return new testInspectListService(dataService);
    }
}

testInspectListService.factory.$inject = ['dataService'];
export default testInspectListService;