// LINT_TAG 619FC2CCFC22D56BDA4126896896DDA10B3E3717238E9B0041C236B3D4B9C71A
'use strict';
import $log from 'hlog';

class transactionLogQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupQueryResult(params) {
        return this.dataService.getSecurityGroupQueryResult(params).then(result => result.data);
    }

    static factory (dataService) {
        return new transactionLogQueryService(dataService);
    }
}

transactionLogQueryService.factory.$inject = ['dataService'];
export default transactionLogQueryService;