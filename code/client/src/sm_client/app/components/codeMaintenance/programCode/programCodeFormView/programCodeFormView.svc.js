// LINT_TAG FB5AEEDEE7B65F31DD969D40E527AC9A6C7770D5104938693C5052638EFBA7B3
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
