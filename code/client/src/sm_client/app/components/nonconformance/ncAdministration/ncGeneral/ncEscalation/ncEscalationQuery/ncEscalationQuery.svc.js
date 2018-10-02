// LINT_TAG 63DF7321F397C4156C132409713D8A1CDFB42783A0ABA968C9B65E3EF8DB7305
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