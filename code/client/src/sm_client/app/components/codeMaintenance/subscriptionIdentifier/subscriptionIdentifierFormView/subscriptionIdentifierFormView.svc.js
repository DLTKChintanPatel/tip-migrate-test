// LINT_TAG 659A22DB594EC261CB3BF8517CA96BAF07BCB3C812861F56425DDF939AAF7C59
'use strict';

class SubscriptionIdentifierFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateSubscriptionIdentForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SubscriptionIdentifierFormViewService(dataService);
    }
}

SubscriptionIdentifierFormViewService.factory.$inject = ['dataService'];
export default SubscriptionIdentifierFormViewService;
