// LINT_TAG 37E60A47461865E12C54646763BCE1AD6E3B6BF297F7346715CCA29E354EF5AA
'use strict';

class ContractToProgramRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ContractToProgramRelationService( dataService );
    }
}

ContractToProgramRelationService.factory.$inject = [ 'dataService' ];
export default ContractToProgramRelationService;
