// LINT_TAG 597D5EE42733C7AF433A3D9EFA0C4FEF0812B18C958EE5FAA7A2110BB37D2A67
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