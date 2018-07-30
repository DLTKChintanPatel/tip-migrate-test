'use strict';
import $log from 'hlog';

class ipCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryIpCommonCriteria(params) {
        return this.dataService.queryIpCommonCriteria(params).then(data => data.data);
    }

    saveIpCommonCriteria(params) {
        return this.dataService.saveIpCommonCriteria(params).then(data => data.data);
    }

    deleteIpCommonCriteria(params) {
        return this.dataService.deleteIpCommonCriteria(params).then(data => data.data);
    }

    static factory(dataService) {
        return new ipCommonCriteriaService(dataService);
    }
}

ipCommonCriteriaService.factory.$inject = ['dataService'];
export default ipCommonCriteriaService;
