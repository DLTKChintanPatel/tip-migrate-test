// LINT_TAG 9DA2ED2298201A842B3A48BD108DCDC6412AAF7C500E8D44C4500B43F9B6891C
'use strict';

class DmAssociatedSuppliersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getdmAssociateRelList(params) {
        return this.dataService.getdmAssociateRelList(params).then(result => result.data);
    }

    updateSavedmAssociateRecord(params) {
        return this.dataService.updateSavedmAssociateRecord(params).then(result => result.data);
    }

    deleteAssociateSuplRecord(params) {
        return this.dataService.deleteAssociateSuplRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new DmAssociatedSuppliersService(dataService);
    }
}

DmAssociatedSuppliersService.factory.$inject = ['dataService'];
export default DmAssociatedSuppliersService;