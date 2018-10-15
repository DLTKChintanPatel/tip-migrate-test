// LINT_TAG 56C23D91A5F1A422B4F834AF97A4EF5315969C4E5154C09DD1A2AA37DC019153
'use strict';

class WarehouseFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateWarehouse(params) {
        return this.dataService.saveOrUpdateWarehouse(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new WarehouseFormViewService( dataService );
    }
}

WarehouseFormViewService.factory.$inject = [ 'dataService' ];
export default WarehouseFormViewService;
