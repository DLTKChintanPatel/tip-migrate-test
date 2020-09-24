// LINT_TAG 64DB3486908C16E8FBE9D0A6A03017C14E9040681CCA1EA067BE18CBC0F956B3
'use strict';

class AdvProductQualityService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getApqData ( params ) {
        return this.dataService.getApqData( params ).then( result => result.data );
    }

    getApqAuxiliaryData ( params ) {
        return this.dataService.getApqAuxiliaryData( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AdvProductQualityService( dataService );
    }
}

AdvProductQualityService.factory.$inject = [ 'dataService' ];
export default AdvProductQualityService;
