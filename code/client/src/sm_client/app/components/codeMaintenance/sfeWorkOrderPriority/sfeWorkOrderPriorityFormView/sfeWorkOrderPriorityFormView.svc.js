// LINT_TAG 41D3754046055E9B122AE62EC0D592CC3F664EE2985BF193751C3FA2FCC7092E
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
