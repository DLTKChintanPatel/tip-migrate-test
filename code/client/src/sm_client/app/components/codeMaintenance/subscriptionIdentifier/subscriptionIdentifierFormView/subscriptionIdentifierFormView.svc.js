// LINT_TAG 684AFD735E6CEBFB2F68F1F17FEC03F7723C1CE89C00BD914907BC6FE0D26784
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
