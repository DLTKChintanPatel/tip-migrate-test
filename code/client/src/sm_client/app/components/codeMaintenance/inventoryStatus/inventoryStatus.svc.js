'use strict';

class InventoryStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateInventoryStatusRecord(param) {
        return this.dataService.deactivateInventoryStatus(param).then(result => result.data);
    }

    static factory ( dataService ) {
        return new InventoryStatusService( dataService );
    }
}

InventoryStatusService.factory.$inject = [ 'dataService' ];
export default InventoryStatusService;