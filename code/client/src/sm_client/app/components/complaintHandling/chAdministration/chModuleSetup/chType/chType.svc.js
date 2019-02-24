// LINT_TAG C4F794830C13C01EE2A176F7C9C2D6EC6A02B66CF420B30FF8EF009A582C83A0
'use strict';

class ChTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeHistory(params) {
        return this.dataService.getChTypeHistory(params).then(result => result.data);
    }

    saveUpdateChType(params) {
        return this.dataService.saveUpdateChType(params).then(result => result.data);
    }

    deleteChType(params) {
        return this.dataService.deleteChType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChTypeService(dataService);
    }
}

ChTypeService.factory.$inject = ['dataService'];
export default ChTypeService;