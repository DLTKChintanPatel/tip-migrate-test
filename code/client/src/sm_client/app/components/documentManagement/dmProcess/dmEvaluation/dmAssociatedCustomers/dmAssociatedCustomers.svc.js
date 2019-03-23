// LINT_TAG 2992CEB1A7A9F54F30ECEF23D5C0012673FD7E75AC9E8A4793302C066B75A648
'use strict';

class DmAssociatedCustomersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAssoCustList(params) {
        return this.dataService.getAssoCustList(params).then(result => result.data);
    }

    updateSaveAssoCustRecord(params) {
        return this.dataService.updateSaveAssoCustRecord(params).then(result => result.data);
    }

    deleteAssoCustRecord(params) {
        return this.dataService.deleteAssoCustRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new DmAssociatedCustomersService(dataService);
    }
}

DmAssociatedCustomersService.factory.$inject = ['dataService'];
export default DmAssociatedCustomersService;