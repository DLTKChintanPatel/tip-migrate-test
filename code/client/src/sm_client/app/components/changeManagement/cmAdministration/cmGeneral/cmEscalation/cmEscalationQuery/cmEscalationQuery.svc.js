// LINT_TAG 3E592CC4B3DD4A6276CE759F1A40132F84E02B4A7DF04F3E32703A0E9878F972
'use strict';
import $log from 'hlog';

class cmEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCmTypeListforCurrentBu(params) {
        return this.dataService.getCmTypeListforCurrentBu(params).then(result => result.data);
    }

    getCmListForEscCm(params) {
        return this.dataService.getCmListForEscCm(params).then(result => result.data);
    }

    static factory (dataService) {
        return new cmEscalationQueryService(dataService);
    }
}

cmEscalationQueryService.factory.$inject = [ 'dataService' ];
export default cmEscalationQueryService;