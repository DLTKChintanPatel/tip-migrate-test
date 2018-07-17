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

    saveIpCommonCriterion(params) {
        return this.dataService.saveIpCommonCriterion(params).then(data => data.data);
    }

    deleteIpCommonCriterion(params) {
        return this.dataService.deleteIpCommonCriterion(params).then(data => data.data);
    }

    static factory(dataService) {
        return new ipCommonCriteriaService(dataService);
    }
}

ipCommonCriteriaService.factory.$inject = ['dataService'];
export default ipCommonCriteriaService;
