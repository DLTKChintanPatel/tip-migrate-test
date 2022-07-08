// LINT_TAG CAC5765AD7E339F2497AFAF9D16BFC4ED41636D6E599261DC8D437464A22FADE
'use strict';

class ViewConsumableTransactionsFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ViewConsumableTransactionsFormViewService(dataService);
    }
}

ViewConsumableTransactionsFormViewService.factory.$inject = [ 'dataService' ];

export default ViewConsumableTransactionsFormViewService;
