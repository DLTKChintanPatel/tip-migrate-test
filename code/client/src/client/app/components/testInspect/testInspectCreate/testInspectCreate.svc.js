'use strict';

import $log from 'hlog';

class testInspectCreateService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getTestInspectCreateSetup(domain){
        var deferred = this.$q.defer();

        let data = domain.getData();
        if (data && data.tiCreateObj) {
            deferred.resolve(data);
        } else {
            this.dataService.getTestInspectCreateSetup().then(result => {
                result.data.selectedSerials = this.dataService.getUser().getUserData().serials;    
                result.data.isPass = true;
                result.data.isSingleOrMultipleDefect = 'single';
                result.data.resultAttachmentGrp = 0;
                result.data.resultRemarks = '';
                result.data.toolUsage = {};
                result.data.component = {};
                let blankItem = null;
                let defaultItem = {defectCode:'0', defLongDesc: 'No Defect'};
                result.data.defectCodeList.unshift(defaultItem);
                result.data.defectCodeList.unshift(blankItem);

                result.data.selectedDefectCode = blankItem;
                if (result.data.snSetup.skipDefectNoPF === "T" && result.data.operation.passFail === "F"){
                    result.data.selectedDefectCode = defaultItem;
                }
                domain.addData(result.data);
                deferred.resolve(result.data);
               // debugger;
                });
        }
        
        return deferred.promise;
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

    static factory(dataService, $q) {
        return new testInspectCreateService(dataService, $q);
    }
}

testInspectCreateService.factory.$inject = ['dataService', '$q'];
export default testInspectCreateService;