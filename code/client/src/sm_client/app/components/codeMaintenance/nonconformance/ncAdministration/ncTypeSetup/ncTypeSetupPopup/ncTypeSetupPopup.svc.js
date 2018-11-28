// LINT_TAG 71B803A563585D8901CDD850F43D84EDE0FD7A7A85AA37B75735191EF15D4592
'use strict';
import $log from 'hlog';

class ncTypeSetupPopupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupPopupService(dataService);
    }
}

ncTypeSetupPopupService.factory.$inject = ['dataService'];
export default ncTypeSetupPopupService;