// LINT_TAG 2FDEA0092C80354337AB7A2F643F66F3A7C3A8ADABB0F34E56791F9C46FC7AFC
'use strict';

class ContractToLocationRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ContractToLocationRelationService( dataService );
    }
}

ContractToLocationRelationService.factory.$inject = [ 'dataService' ];
export default ContractToLocationRelationService;
