'use strict';

class InventoryStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    createInventoryStatus(param) {
        return this.dataService.createInventoryStatus(param).then(result => result.data);
    }

    updateInventoryStatus(param) {
        return this.dataService.updateInventoryStatus(param).then(result => result.data);
    }

    static factory ( dataService ) {
        return new InventoryStatusFormViewService( dataService );
    }
}

InventoryStatusFormViewService.factory.$inject = [ 'dataService' ];
export default InventoryStatusFormViewService;
