// LINT_TAG CA177DD59F7404626DC5C7135B59BA2F12E8E6B131607C3E93767B0774CC5122
'use strict';

class FmeTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateFmeType(params) {
        return this.dataService.saveOrUpdateFmeType(params).then(result => result.data);
    }

    getFmeTypeHistList(params) {
        return this.dataService.getFmeTypeHistList(params).then(result => result.data);
    }

    deleteFmeType(params) {
        return this.dataService.deleteFmeType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new FmeTypeService(dataService);
    }
}

FmeTypeService.factory.$inject = [ 'dataService' ];

export default FmeTypeService;