// LINT_TAG EBE87E318CCBD9FBCBD4E55D5260A0FA7DADE5F4B691F6664097781023CD0E18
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