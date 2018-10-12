// LINT_TAG A76FED16E73D2ABA5E955559CEDA1C05118319B3CB1CCD66E0D133D864F9772E
'use strict';
import $log from 'hlog';

class acSecurityGroupQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new acSecurityGroupQueryService(dataService);
    }
}

acSecurityGroupQueryService.factory.$inject = ['dataService'];
export default acSecurityGroupQueryService;