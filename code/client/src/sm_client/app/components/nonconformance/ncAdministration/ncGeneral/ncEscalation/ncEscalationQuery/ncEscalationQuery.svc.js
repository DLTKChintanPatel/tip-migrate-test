// LINT_TAG E31BC0F7B81183EA3DF117DD497424CE478F1E0836FBDBA94F8903D26092552F
'use strict';
import $log from 'hlog';

class ncEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncEscalationQueryService(dataService);
    }
}

ncEscalationQueryService.factory.$inject = ['dataService'];
export default ncEscalationQueryService;