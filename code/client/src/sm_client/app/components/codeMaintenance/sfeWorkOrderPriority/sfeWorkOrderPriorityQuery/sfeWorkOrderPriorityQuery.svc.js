// LINT_TAG 993D8E8F021BFED7E149BF31159AC5F7DE1BF3CF78C0C18B21800DF95147CBAA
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