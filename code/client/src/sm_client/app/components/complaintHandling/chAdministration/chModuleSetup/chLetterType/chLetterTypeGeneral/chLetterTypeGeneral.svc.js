// LINT_TAG 50CEB1D1FBDD81375C8B1377E217C215F8433D315AB5B29B9C2CD63D8923E5BC
'use strict';

class ChLetterTypeGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeGeneralService( dataService );
    }
}

ChLetterTypeGeneralService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeGeneralService;
