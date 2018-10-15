// LINT_TAG C34B7CF91412DBF0168D3055110C919E1C4825BF71C01D5F4616F558F30A2C05
'use strict';
import $log from 'hlog';

class acSecurityGroupQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupQueryResult(params) {
        return this.dataService.getSecurityGroupQueryResult(params).then(result => result.data);
    }

    static factory (dataService) {
        return new acSecurityGroupQueryService(dataService);
    }
}

acSecurityGroupQueryService.factory.$inject = ['dataService'];
export default acSecurityGroupQueryService;