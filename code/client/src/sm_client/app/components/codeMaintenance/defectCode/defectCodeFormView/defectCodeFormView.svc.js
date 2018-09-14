// LINT_TAG 188093E1B66E94DB3719BABDB738DB0AA46FC4BF9A2DE3017B69D4B48BC25F92
'use strict';

class defectCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeFormViewService( dataService );
    }
}

defectCodeFormViewService.factory.$inject = [ 'dataService' ];
export default defectCodeFormViewService;
