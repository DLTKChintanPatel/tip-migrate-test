// LINT_TAG A4A1566B433FD2B24293D6D8D118BCAF80F5BD67BE610CE685110728894503EC
'use strict';

class productGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupQueryService( dataService );
    }
}

productGroupQueryService.factory.$inject = [ 'dataService' ];
export default productGroupQueryService;
