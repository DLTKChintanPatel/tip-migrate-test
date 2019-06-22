// LINT_TAG C6F8054DDBE48FC948979FD0EB4FC21344BD9D13FB2EE4580988FCAF1A313D8B
'use strict';

class tmPersonnelMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelMasterQueryService( dataService );
    }
}

tmPersonnelMasterQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelMasterQueryService;
