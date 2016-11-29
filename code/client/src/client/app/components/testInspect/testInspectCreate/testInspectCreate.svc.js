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
                result.data.selectedSerials = this.dataService.getUser().getUserData();    
                result.data.isPass = true;
                result.data.isSingleOrMultipleDefect = 'single';
                result.data.resultAttachmentGrp = 0;
                result.data.toolUsage = {};
                result.data.component = {};

                domain.addData(result.data);
                deferred.resolve(result.data);
                });
        }
        
        return deferred.promise;
        
                /*
         i.      If it has data, then return this data (use this data to populate the testInspectCreate screen).
         ii.      If no data, then
            1.       call /testinspect/getSetup to get the initial data.
            2.       Default the pass/fail radio group to “Pass”.  Set isPass = radio button equivalent of pass.
            3.       Set selectedSerials = user data’s serials
            4.       Set isSingleOrMultipleDefect = radio button equivalent of “single”.
            5.       Set resultAttachmentGrp = 0
            6.       Set toolUsage = {};
            7.       Set component = {};
            8.       Store the data in the domain.
         */
                          //  domain.dumpToLog();
       // let dom = this.domain;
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