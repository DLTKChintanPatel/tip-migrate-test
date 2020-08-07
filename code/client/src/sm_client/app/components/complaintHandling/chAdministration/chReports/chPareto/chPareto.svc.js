// LINT_TAG 46BADAF2AA12EC94D07DC5C23EE5807184ED8E4B5CF640F90388F227C91281C2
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
