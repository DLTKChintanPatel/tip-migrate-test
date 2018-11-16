// LINT_TAG A90A9A9D87E80DFAA7D499257E26362EA474A12193A8270EF5CF13B7A04EDDD4
'use strict';

class dispositionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeFormViewService( dataService );
    }
}

dispositionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default dispositionCodeFormViewService;
