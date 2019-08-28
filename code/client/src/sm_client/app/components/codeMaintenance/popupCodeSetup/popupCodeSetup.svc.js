// LINT_TAG 462572961E7F83E1E227CA6759E0F59A9BB5CC787F6AC2C0E6528D20804381BE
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
