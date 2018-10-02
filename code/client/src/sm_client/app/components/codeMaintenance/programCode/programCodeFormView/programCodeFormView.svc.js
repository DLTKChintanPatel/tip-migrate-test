// LINT_TAG 86169BC1134304DADC607F1B3E32B72FA9DAA6FBFDA4961D58E6AD662B2A19EA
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
