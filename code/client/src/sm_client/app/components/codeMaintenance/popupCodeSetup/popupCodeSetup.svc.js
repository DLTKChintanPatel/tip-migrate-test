// LINT_TAG 6FCC2DA3DA256352641CDFBB7B3A750E2F6115E893BF41A364A84C52DF255EC4
'use strict';

class PopupCodeSetupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PopupCodeSetupService( dataService );
    }
}

PopupCodeSetupService.factory.$inject = [ 'dataService' ];
export default PopupCodeSetupService;
