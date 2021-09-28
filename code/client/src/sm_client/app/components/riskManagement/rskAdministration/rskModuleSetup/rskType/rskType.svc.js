// LINT_TAG 564AB00587BF4AE97D378B37778F4EE6C4B7C98367009D229C0E72533B432E53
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