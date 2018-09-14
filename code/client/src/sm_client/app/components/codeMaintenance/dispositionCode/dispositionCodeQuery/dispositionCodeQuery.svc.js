// LINT_TAG C9DCF8D46134B0111C10ACD8A11E7AD78AE46DB3BABFD78893B7972CFEF4B26F
'use strict';

class dispositionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeQueryService( dataService );
    }
}

dispositionCodeQueryService.factory.$inject = [ 'dataService' ];
export default dispositionCodeQueryService;