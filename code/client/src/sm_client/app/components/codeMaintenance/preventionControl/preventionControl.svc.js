// LINT_TAG 6D8F3B36B0A1535AF9B3076C27A1BF66222106F133F9F365A17B44AADDF54C14
'use strict';

class PreventionControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PreventionControlService( dataService );
    }
}

PreventionControlService.factory.$inject = [ 'dataService' ];
export default PreventionControlService;