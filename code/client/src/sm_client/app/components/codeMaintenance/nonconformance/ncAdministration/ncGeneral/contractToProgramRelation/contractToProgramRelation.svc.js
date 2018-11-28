// LINT_TAG FB2104E2BC6268D28368B24711066AB48EDE82036B88CAA80DD96D5D4D748020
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
