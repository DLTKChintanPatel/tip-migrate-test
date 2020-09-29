// LINT_TAG 3E592CC4B3DD4A6276CE759F1A40132F84E02B4A7DF04F3E32703A0E9878F972
'use strict';
import $log from 'hlog';

class apqEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getApqTypeListforCurrentBu(params) {
        return this.dataService.getApqTypeListforCurrentBu(params).then(result => result.data);
    }

    getApqListForEscApq(params) {
        return this.dataService.getApqListForEscApq(params).then(result => result.data);
    }

    static factory (dataService) {
        return new apqEscalationQueryService(dataService);
    }
}

apqEscalationQueryService.factory.$inject = [ 'dataService' ];
export default apqEscalationQueryService;