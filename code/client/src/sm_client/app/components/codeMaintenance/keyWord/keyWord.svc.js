// LINT_TAG 55B9559995592BF60A9A4B09F11BC8EBB0950122E6203A6EABF6D633D5271FE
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
