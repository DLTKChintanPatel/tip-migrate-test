// LINT_TAG 16A19AACED12E2286B3B598F86A47DEBF0CBD32134C3AFCF95F759D332CE4EA2
'use strict';

class intervalTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeListService( dataService );
    }
}

intervalTypeListService.factory.$inject = [ 'dataService' ];
export default intervalTypeListService;
