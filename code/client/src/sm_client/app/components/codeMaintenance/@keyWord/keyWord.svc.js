// LINT_TAG A719F52B6F0F6A7D396BD9C2B54B254144924711111146E6AC6940CB402D615D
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
