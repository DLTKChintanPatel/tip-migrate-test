// LINT_TAG 5556FC4BE6A713FE5AAA520484E278A2BF430D4CF9A5E09C0734552534F64B02
'use strict';

class InventoryMasterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new InventoryMasterService(dataService);
    }
}

InventoryMasterService.factory.$inject = ['dataService'];
export default InventoryMasterService;
