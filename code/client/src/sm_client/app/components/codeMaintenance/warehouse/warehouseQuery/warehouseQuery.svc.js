// LINT_TAG 78C6F715CAB2DFAF9F964AB1CC5545102ACF31EBE9BA8F7E2CE572D3D27ACB65
'use strict';

class WarehouseQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getWarehouseList(params) {
        return this.dataService.getWarehouseQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new WarehouseQueryService( dataService );
    }
}

WarehouseQueryService.factory.$inject = [ 'dataService' ];
export default WarehouseQueryService;