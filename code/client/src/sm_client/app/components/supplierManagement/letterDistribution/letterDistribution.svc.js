// LINT_TAG EC95E5C8A281397F594E37344A6B71BBB7F2B8DA0FE77DFB47013B3DFB1FC1F6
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
        return this.dataService.getSupplierList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new LetterDistributionService( dataService );
    }
}

LetterDistributionService.factory.$inject = [ 'dataService' ];
export default LetterDistributionService;