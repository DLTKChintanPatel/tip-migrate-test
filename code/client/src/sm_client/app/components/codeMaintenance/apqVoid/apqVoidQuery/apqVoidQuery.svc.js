// LINT_TAG 1AED652E83FAF2ED5055992097DA0DB4A321B464D1F5E4ED968C91639937839D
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