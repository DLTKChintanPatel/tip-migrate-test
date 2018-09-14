// LINT_TAG A98D170E8B3AD03DC6935037443DA0A0352A667B58040143A9B58304B1002DC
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
