// LINT_TAG 54776EF1E62CA41553339A6D854679CCAA662E9466F1B7BC7B6CBCB2B2F8F270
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

    getAllChTypes(params) {
        return this.dataService.getAllChTypeList(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChParetoService( dataService );
    }
}

ChParetoService.factory.$inject = [ 'dataService' ];
export default ChParetoService;
