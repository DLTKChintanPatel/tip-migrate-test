// LINT_TAG 3465DF22193FFC3BFA3E01D606DE4BA1B6B3F68458D441BF8B685AA3FF9128B1
'use strict';

class causeCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeFormViewService( dataService );
    }
}

causeCodeFormViewService.factory.$inject = [ 'dataService' ];
export default causeCodeFormViewService;