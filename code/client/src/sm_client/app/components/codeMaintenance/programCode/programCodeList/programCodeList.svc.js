// LINT_TAG EF07CB945EC0D94296C29D9EF2E177D8574437CE7C5FEF3B2375C1E5AE61E4F9
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;