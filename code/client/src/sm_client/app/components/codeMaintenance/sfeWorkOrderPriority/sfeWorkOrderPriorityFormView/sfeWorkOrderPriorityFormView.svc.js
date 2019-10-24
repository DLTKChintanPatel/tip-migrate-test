// LINT_TAG 9BF29A74A25D2D598148152AF2AA2FB4B26737E0BFDE6C6582F19A73BED88769
'use strict';

class SfeWorkOrderPriorityFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateSfeWorkOrderPriority(params) {
        return this.dataService.saveOrUpdateSfeWorkOrderPriority(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SfeWorkOrderPriorityFormViewService(dataService);
    }
}

SfeWorkOrderPriorityFormViewService.factory.$inject = [ 'dataService' ];

export default SfeWorkOrderPriorityFormViewService;
