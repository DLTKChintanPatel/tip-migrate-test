// LINT_TAG 44D516315F1510AD02D61D7547F6B0DC57E91A7422F1694346D0B3196EDDDED1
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