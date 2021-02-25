// LINT_TAG 1834BAB07B95ABD936A1E3EF922C72094ED928988FCA2A620A4F4BBE77CF098D
'use strict';

class TraceableConfigurationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    tcUlCompletionValidation ( params ) {
        return this.dataService.tcUlCompletionValidation( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TraceableConfigurationService( dataService );
    }
}

TraceableConfigurationService.factory.$inject = [ 'dataService' ];
export default TraceableConfigurationService;
