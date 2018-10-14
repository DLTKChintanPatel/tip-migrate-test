// LINT_TAG 326BB9B0E04055BC278B4CEB2B2AA031DB64F3B6526B2BCAFF56338B6DD22EED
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