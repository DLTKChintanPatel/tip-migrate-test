// LINT_TAG 9622E39995BFABB29E087309D208BC84B80361219156937E37025F27E850FEE4
'use strict';

class dispositionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeListService( dataService );
    }
}

dispositionCodeListService.factory.$inject = [ 'dataService' ];
export default dispositionCodeListService;