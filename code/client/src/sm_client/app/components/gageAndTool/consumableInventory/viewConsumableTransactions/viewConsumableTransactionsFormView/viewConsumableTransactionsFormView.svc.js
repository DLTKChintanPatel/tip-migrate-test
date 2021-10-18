// LINT_TAG 8DB2F4C1C7D0800FB7FCFD5BEDF2EC12B580CA1D7D2DCCE1466C67B31509F8F0
'use strict';

class ViewConsumableTransactionsFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ViewConsumableTransactionsFormViewService(dataService);
    }
}

ViewConsumableTransactionsFormViewService.factory.$inject = [ 'dataService' ];

export default ViewConsumableTransactionsFormViewService;
