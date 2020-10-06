// LINT_TAG EEAC55D71D94E7B1A75BEF0AADD13929F3D8CFF8EBE2A726778290529C8D2B1B
'use strict';

class LetterDistributionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateLetterDistributionRecord(params) {
        return this.dataService.saveOrUpdateSrLetterDistribution(params).then(result => result.data);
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

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterDistributionService( dataService );
    }
}

LetterDistributionService.factory.$inject = [ 'dataService' ];
export default LetterDistributionService;