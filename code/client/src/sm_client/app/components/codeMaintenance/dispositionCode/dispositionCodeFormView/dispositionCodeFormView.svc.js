// LINT_TAG BE0B81E95D5A9DA74C42CB96E535EE5553B652FB4553B5AF4C89FC0C9B29BE36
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
