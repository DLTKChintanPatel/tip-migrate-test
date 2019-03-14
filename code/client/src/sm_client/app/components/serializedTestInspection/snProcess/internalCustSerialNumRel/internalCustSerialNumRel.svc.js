// LINT_TAG 5086FB56AD7F4011658FC77B592307F37BA12C2D4BDA3CDD6049B837B71495D4
'use strict';

class InternalCustSerialNumRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new InternalCustSerialNumRelService( dataService );
    }
}

InternalCustSerialNumRelService.factory.$inject = [ 'dataService' ];
export default InternalCustSerialNumRelService;
