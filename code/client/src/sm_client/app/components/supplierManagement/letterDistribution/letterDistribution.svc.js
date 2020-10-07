// LINT_TAG A70D447F87A839B05786AD0148806C527D40C9944E8ABC3EB7AD18E512789686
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