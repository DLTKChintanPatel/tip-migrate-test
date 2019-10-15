// LINT_TAG 8FEB7C69E0213826234F0CFFF4AF7C1456C6ED6F6A6DDB6AD9868751DB2B137C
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
