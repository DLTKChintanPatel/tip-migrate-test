// LINT_TAG F1EFA2FAAE334CE67F1E10A60F53D5219355F3EAAE0B83E5050A721035D62FD1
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
