// LINT_TAG FF8ED6111A5A4C98B51F45A2FE7F513BE50781AF3050B864876FB769ACE737DB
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