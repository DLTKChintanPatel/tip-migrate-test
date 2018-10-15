// LINT_TAG F6D2064FEAD939F9DD53EBD87A53D9156BA4BE59CEAF644E2C63FD5277B91084
'use strict';
import $log from 'hlog';

class acSecurityGroupSecurityViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new acSecurityGroupSecurityViewService(dataService);
    }
}

acSecurityGroupSecurityViewService.factory.$inject = ['dataService'];
export default acSecurityGroupSecurityViewService;