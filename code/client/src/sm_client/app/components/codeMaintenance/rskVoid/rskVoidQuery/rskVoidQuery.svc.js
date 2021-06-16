// LINT_TAG F1296575EC39FCE078B69948ADCEB6AEBC16633CF1E661E9B6D36868950BC724
'use strict';
import $log from 'hlog';

class rskVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getRskVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new rskVoidQueryService(dataService);
    }
}

rskVoidQueryService.factory.$inject = [ 'dataService' ];
export default rskVoidQueryService;