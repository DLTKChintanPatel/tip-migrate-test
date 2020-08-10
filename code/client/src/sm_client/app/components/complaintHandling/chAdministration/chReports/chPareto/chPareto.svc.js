// LINT_TAG 1E7C5C3C90A42F125E3770D6F2C0FD3ECF3D0A0A7F5EF39584461E7ACF10F27D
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
