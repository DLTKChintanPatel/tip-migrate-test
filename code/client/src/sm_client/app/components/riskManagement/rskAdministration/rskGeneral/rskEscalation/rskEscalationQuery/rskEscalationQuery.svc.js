// LINT_TAG 3E592CC4B3DD4A6276CE759F1A40132F84E02B4A7DF04F3E32703A0E9878F972
'use strict';
import $log from 'hlog';

class rskEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getRskTypeListforCurrentBu(params) {
        return this.dataService.getRskTypeListforCurrentBu(params).then(result => result.data);
    }

    getRskListForEscRsk(params) {
        return this.dataService.getRskListForEscRsk(params).then(result => result.data);
    }

    static factory (dataService) {
        return new rskEscalationQueryService(dataService);
    }
}

rskEscalationQueryService.factory.$inject = [ 'dataService' ];
export default rskEscalationQueryService;