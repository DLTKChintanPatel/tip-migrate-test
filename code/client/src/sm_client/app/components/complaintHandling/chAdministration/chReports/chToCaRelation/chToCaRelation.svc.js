// LINT_TAG 193C91C83C8033F061C65E439182924F452826D7DCE81AA36E2770A9CE380CC0
'use strict';

class ChToCaRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChToCaRelationReport(params) {
        return this.dataService.getChToCaRelationReport(params).then( result => result.data );
    }

    checkChIdentification(params) {
        return this.dataService.checkChIdentification(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChToCaRelationService( dataService );
    }
}

ChToCaRelationService.factory.$inject = [ 'dataService' ];
export default ChToCaRelationService;
