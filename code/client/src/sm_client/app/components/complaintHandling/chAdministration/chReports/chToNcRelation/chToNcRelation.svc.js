// LINT_TAG A364CF459A7CE022B68132BD43DB7DCED16DFEF874E8CCCC0BAF073049B6D04B
'use strict';

class ChToNcRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChToNcRelationReport(params) {
        return this.dataService.getChToNcRelationReport(params).then( result => result.data );
    }

    checkChIdentification(params) {
        return this.dataService.checkChIdentification(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChToNcRelationService( dataService );
    }
}

ChToNcRelationService.factory.$inject = [ 'dataService' ];
export default ChToNcRelationService;
