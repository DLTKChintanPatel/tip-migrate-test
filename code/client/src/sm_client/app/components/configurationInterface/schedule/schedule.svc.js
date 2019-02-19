// LINT_TAG 3F8864553E6D234A277B6F7A8FF14DB71A9420FEAA0758F22F96A1C6CB5B0481
'use strict';
import $log from 'hlog';

class transactionLogListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new transactionLogListService(dataService);
    }
}

transactionLogListService.factory.$inject = ['dataService'];
export default transactionLogListService;