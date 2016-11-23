'use strict';

import $log from 'hlog';

class testInspectCreateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    //TODO this is just a place holder until dev gets underway
    getTestInspectionCreateing() {
        return this.dataService.getTestInspectCreate().then(result => result.data);
    }

    getMultDefectColumns() {
        return [
            {
                alignment: "center",
                dataField: 'defectcode',
                caption: 'Defect Code'
            }, {
                alignment: "center",
                dataField: 'defectqty',
                caption: 'Defect Qty'
            }, {
                alignment: "center",
                dataField: 'referencedesignator',
                caption: 'Reference Designator'
            }, {
                alignment: "center",
                dataField: 'componentpartnumber',
                caption: 'Component Part Number'
            }, {
                alignment: "center",
                dataField: 'dcndreq',
                caption: 'Defect Code NC Required',
            }, {
                alignment: "center",
                dataField: 'reqfailchain',
                caption: 'Require Fail Chain'
            }, {
                alignment: "center",
                dataField: 'serialnumber',
                caption: 'Serial Number'
            }, {
                alignment: "center",
                dataField: 'lotcode',
                caption: 'Lot Code'
            }, {
                alignment: "center",
                dataField: 'heatcode',
                caption: 'Heat Code'
            }, {
                alignment: "center",
                dataField: 'datecode',
                caption: 'Date Code'
            }
        ];
    }

    static factory(dataService) {
        return new testInspectCreateService(dataService);
    }
}

testInspectCreateService.factory.$inject = ['dataService'];
export default testInspectCreateService;