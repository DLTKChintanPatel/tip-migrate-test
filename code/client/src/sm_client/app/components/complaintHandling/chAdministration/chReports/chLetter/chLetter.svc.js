// LINT_TAG 5B0C05CD5CE4CC649BDE4EF602D50E01CADAB3E3ED42E001182F527B3B9FBF91
'use strict';

class ChLetterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChLetterTypeList(params) {
        return this.dataService.getChLetterTypeList(params).then( result => result.data );
    }

    getChLetterReport(params) {
        return this.dataService.getChLetterReport(params).then( result => result.data );
    }

    checkChIdentification(params) {
        return this.dataService.checkChIdentification(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChLetterService( dataService );
    }
}

ChLetterService.factory.$inject = [ 'dataService' ];
export default ChLetterService;
