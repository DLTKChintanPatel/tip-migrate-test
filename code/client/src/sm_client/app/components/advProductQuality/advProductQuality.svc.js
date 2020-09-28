// LINT_TAG CCE357B168001339408B92905840E80A452481503521E033CA1330F11893092B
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
