// LINT_TAG B3C4B0A2A1956063B0ECB93A7DDF292BAD2D5C6C29A7596A44F3B86733E43687
'use strict';

class DmAssociatedPartNumbersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getdmAssocPartNumist(params) {
        return this.dataService.getdmAssocPartNumist(params).then(result => result.data);
    }

    updateSavedmAssocPartNumberRecord(params) {
        return this.dataService.updateSavedmAssocPartNumberRecord(params).then(result => result.data);
    }

    deleteAssociatePartNumRecord(params) {
        return this.dataService.deleteAssociatePartNumRecord(params).then(result => result.data);
    } 

    static factory(dataService) {
        return new DmAssociatedPartNumbersService(dataService);
    }
}

DmAssociatedPartNumbersService.factory.$inject = ['dataService'];
export default DmAssociatedPartNumbersService;