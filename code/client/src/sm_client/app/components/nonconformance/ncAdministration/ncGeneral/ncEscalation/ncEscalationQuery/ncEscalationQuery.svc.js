// LINT_TAG 2BF04A9167E34DF569AB9F296D1F89C4CE2603E3FCE0682FC55792F62618C7F7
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