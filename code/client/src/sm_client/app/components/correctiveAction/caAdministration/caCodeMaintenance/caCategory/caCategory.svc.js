// LINT_TAG 4B74DC25118B6B0D7DDE49E8F59065EA06941B229CE5DB7727E8D2E5F9723B5A
'use strict';

class CACategoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CACategoryService( dataService );
    }
}

CACategoryService.factory.$inject = [ 'dataService' ];
export default CACategoryService;
