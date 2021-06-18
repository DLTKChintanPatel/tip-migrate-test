// LINT_TAG E6BFE55B0C85F724DB6A2589CE185DC6E8997CEC6EFC0D62284E71D8484714DD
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