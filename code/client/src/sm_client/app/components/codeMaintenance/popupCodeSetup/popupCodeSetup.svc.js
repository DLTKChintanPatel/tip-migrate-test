// LINT_TAG BABA3789CF77B3580EAC0A378B26957E172010712643BE033F1E70958DDECAFC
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
