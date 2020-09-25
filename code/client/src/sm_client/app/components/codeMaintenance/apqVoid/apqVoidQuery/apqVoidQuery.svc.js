// LINT_TAG 551CF70ED52F1DDA83096E9DD99286869DC441B472A7540C2B5DC47AEA21FB59
'use strict';
import $log from 'hlog';

class apqVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getApqVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new apqVoidQueryService(dataService);
    }
}

apqVoidQueryService.factory.$inject = [ 'dataService' ];
export default apqVoidQueryService;