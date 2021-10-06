// LINT_TAG C8E087813FD6DBBA7A78B237BCDB4C0B6A4B4C756CEC098D07C2115908C44874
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

    getValidationResultForUpplorLevel (params ) {
        return this.dataService.getValidationResultForUpplorLevel(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TraceableConfigurationService( dataService );
    }
}

TraceableConfigurationService.factory.$inject = [ 'dataService' ];
export default TraceableConfigurationService;
