// LINT_TAG FF15C32757A49FD7F9EB250F511D1D4F2C60201E96D2C5EEBBFEF4B5B9823C22
'use strict';
import $log from 'hlog';

class transactionLogListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new transactionLogListService(dataService);
    }
}

transactionLogListService.factory.$inject = [ 'dataService' ];
export default transactionLogListService;