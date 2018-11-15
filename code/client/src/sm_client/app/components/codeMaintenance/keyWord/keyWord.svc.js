// LINT_TAG 2D3BC5C4B913A5CEB61E6EB704D8A2A0FF0267676674569FB098C74A36AB5C66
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
