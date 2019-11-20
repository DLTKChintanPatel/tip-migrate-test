// LINT_TAG 92C2BEB63661A4B1A0E8A3EC8305B0F306291AC8B31A1B5E875DA1345C89F635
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