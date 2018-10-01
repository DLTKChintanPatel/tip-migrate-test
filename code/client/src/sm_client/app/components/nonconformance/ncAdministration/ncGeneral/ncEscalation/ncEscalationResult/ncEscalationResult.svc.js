// LINT_TAG CAF883AC3542216CFC9DA2C7B9E972309A885A585F1D07238919F2C56B33FDE7
'use strict';
import $log from 'hlog';

class ncEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
	

    static factory (dataService) {
        return new ncEscalationResultService(dataService);
    }
}


ncEscalationResultService.factory.$inject = ['dataService'];
export default ncEscalationResultService;