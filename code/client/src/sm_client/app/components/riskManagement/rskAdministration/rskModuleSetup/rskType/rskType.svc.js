// LINT_TAG C5ADADEE14872B19DCAFB72D9F4F9B9F338230CEB474E26905C6AAABA7DA0E49
'use strict';

class RskTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeHistList(params) {
        return this.dataService.getRskTypeHistList(params).then(result => result.data);
    }

    deleteRskType(params) {
        return this.dataService.deleteRskType(params).then(result => result.data);
    }

    saveOrUpdateRskType(params) {
        return this.dataService.saveOrUpdateRskType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RskTypeService(dataService);
    }
}

RskTypeService.factory.$inject = [ 'dataService' ];
export default RskTypeService;