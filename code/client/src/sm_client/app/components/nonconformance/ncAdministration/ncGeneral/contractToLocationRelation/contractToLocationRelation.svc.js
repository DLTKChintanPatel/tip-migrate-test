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
