'use strict';

class TcmTransactionOutService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    submitTransactionOutItems() {
        return this.dataService.submitTransactionOutItems(params).then(result => result.data);
    }

    validateInventoryNumber() {
        return this.dataService.validateInventoryNumber(params).then(result => result.data);
    }

    getTransactionInInventoryStatus() {
        return this.dataService.getTransactionInInventoryStatus(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TcmTransactionOutService(dataService);
    }

}

TcmTransactionOutService.factory.$inject = ['dataService'];
export default TcmTransactionOutService;
