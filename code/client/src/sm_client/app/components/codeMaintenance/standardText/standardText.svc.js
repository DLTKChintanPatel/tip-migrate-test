// LINT_TAG D89D4ED0F698EBE6660AE84E28A9643894A4DB6D13AD1838E8BE7383A5B4246B
'use strict';

class StandardTextService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveStandardText(params) {
        return this.dataService.updateSaveStandardText(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardTextService( dataService );
    }
}

StandardTextService.factory.$inject = [ 'dataService' ];
export default StandardTextService;