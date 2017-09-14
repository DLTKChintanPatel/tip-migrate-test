'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCommAdminService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getAvailablePeriods(){    
        return ['1', '3', '6', '12', '24'  ]
    }

    getSpecificRemarks(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "SR";
        params.rStatus = "R";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getSQMData(params) {
        // TODO make call;
        return [];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCommAdminService(dataService);
    }

}
SupplierCommAdminService.factory.$inject = ['dataService'];
export default SupplierCommAdminService;