// LINT_TAG 22CB4D0EDCABF03948C564187BEDA7F46A872C244C32DE642B4BDF98E7783C20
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