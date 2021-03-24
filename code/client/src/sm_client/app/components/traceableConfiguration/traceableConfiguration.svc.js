// LINT_TAG 1AA7641FDD27C6E9C0868BF7AF8FE22F2166BF53431B8D7CE186ACB637D2C6AB
'use strict';

class TraceableConfigurationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    tcUlCompletionValidation ( params ) {
        return this.dataService.tcUlCompletionValidation( params ).then( result => result.data );
    }

    getTcShelfLifeUpdateData(params) {
        return this.dataService.getTcShelfLifeUpdateData(params).then(result => result.data);
    }
    
    getLatestInventoryShelfLifeData(params) {
        return this.dataService.getLatestInventoryShelfLifeData(params).then(result => result.data);
    }

    updateInventoryFromTC(params) {
        return this.dataService.updateInventoryFromTC(params).then(result => result.data);
    }

    getTcmInventoryListByInventories(params) {
        return this.dataService.getTcmInventoryListByInventories(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TraceableConfigurationService( dataService );
    }
}

TraceableConfigurationService.factory.$inject = [ 'dataService' ];
export default TraceableConfigurationService;
