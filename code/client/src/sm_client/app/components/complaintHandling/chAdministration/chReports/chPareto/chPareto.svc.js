// LINT_TAG 79D840D43449FB62A4933033054D994562253B70D7F8BDFF117C7C420C48A498
'use strict';

class ChParetoService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChParetoReport(params) {
        return this.dataService.getChParetoReport(params).then( result => result.data );
    }

    checkChIdentification(params) {
        return this.dataService.checkChIdentification(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChParetoService( dataService );
    }
}

ChParetoService.factory.$inject = [ 'dataService' ];
export default ChParetoService;
