// LINT_TAG 2E4792BA73B9C3CD6248BFA913D9C2EEA2068F60BDB6E61B35601A0A067FA835
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;
