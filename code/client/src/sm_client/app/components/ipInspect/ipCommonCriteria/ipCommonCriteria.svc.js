'use strict';
import $log from 'hlog';

class ipCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    static factory(dataService) {
        return new ipCommonCriteriaService(dataService);
    }
}

ipCommonCriteriaService.factory.$inject = ['dataService'];
export default ipCommonCriteriaService;
