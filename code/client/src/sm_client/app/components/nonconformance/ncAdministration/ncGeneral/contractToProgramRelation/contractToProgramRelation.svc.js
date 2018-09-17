// LINT_TAG 53803F888B47472E24AFC5D35248BADE5331A1C9B7E8018CD8F243A870DECA63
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
