'use strict';
import $log from 'hlog';

class ncVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getNcVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ncVoidQueryService(dataService);
    }
}

ncVoidQueryService.factory.$inject = ['dataService'];
export default ncVoidQueryService;