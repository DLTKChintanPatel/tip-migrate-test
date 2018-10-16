// LINT_TAG 5B917043416EEB1F15EB7C170D6EDC7208C8F73CA7F925B73C7BDF90613A4A91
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