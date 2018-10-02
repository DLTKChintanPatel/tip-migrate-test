// LINT_TAG 895D825841D61882C639C150F356B1B10873198A27DCB82F4AA7471BF2DFD575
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