// LINT_TAG 927DB73E939CD9FCBC03CA97F2B273FC8FBFB304D5193999167AEE7DCA1FEDEB
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
