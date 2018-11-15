// LINT_TAG 504ACCADD3F3A21054AD3257B46C4C4C932DBAD147F38AD473E41DD2B16F4CCA
'use strict';

class KeyWordService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new KeyWordService( dataService );
    }
}

KeyWordService.factory.$inject = [ 'dataService' ];
export default KeyWordService;
