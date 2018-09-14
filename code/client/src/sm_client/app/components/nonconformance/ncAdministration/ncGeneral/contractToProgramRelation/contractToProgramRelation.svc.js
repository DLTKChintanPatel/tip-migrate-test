// LINT_TAG 985B6FF40649958E21992081776D6CF3BBD754725BB2200EF4586C7489ECF8E3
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
