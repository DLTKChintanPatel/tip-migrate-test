// LINT_TAG F0FAD07EF76766432EDA5CD81771FFB9E583871E0329B948522CA7F5081F7BAE
'use strict';

class SfeWorkOrderPriorityQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSfeWorkOrderPriorityList(params) {
        return this.dataService.getSfeWorkOrderPriorityListResult(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SfeWorkOrderPriorityQueryService(dataService);
    }
}

SfeWorkOrderPriorityQueryService.factory.$inject = [ 'dataService' ];

export default SfeWorkOrderPriorityQueryService;