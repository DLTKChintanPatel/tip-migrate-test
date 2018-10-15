// LINT_TAG D4D82BF2DD9C300430F9E8DCD211D3582A9F43B2CC8D87E44F72D31046553FA2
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