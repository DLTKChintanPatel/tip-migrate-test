// LINT_TAG 3F1ACB7D85D363030AE3C576B0636E1C3E15B702EF20F7560F3EAB2CAB2F2845
'use strict';

class InventoryStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateInventoryStatusRecord(param) {
        return this.dataService.activateOrDeactivateInventoryStatus(param).then(result => result.data);
    }

    static factory ( dataService ) {
        return new InventoryStatusService( dataService );
    }
}

InventoryStatusService.factory.$inject = [ 'dataService' ];
export default InventoryStatusService;