// LINT_TAG 880010D87DFD8D8810F32E743733063F75ED5B0789A810692CD4C6B37B6390AD
'use strict';

class tmPersonnelTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeListService( dataService );
    }
}

tmPersonnelTypeListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeListService;