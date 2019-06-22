'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class LetterDistributionService {

    constructor(dataService) {
        this.dataService = dataService;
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

    sendReport(params) {
        return this.dataService.sendPerformanceReport(params).then(result => result.data);
    }

    getLetterSetupTypes(params) {
        return this.dataService.getLetterSetupList(params).then(result => result.data);
    }
    getSupplierTypeList(params) {
        return this.dataService.getSupplierType(params).then(result => result.data);
    }
    getsrCategoryList(params) {
      //  params.supplierCategory = "DEFAULT";
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    getSupplierSites(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterDistributionService(dataService);
    }

}
LetterDistributionService.factory.$inject = ['dataService'];
export default LetterDistributionService;