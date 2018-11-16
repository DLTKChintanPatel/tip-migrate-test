// LINT_TAG 6D14940BF2593E4B71121CDADC519CD92C2F22F53778C22DF955BA88D98B8D39
'use strict';
import $log from 'hlog';

class amCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    getAmCommonCriteriaList(params) {
        return this.dataService.findCommonCritForAudit(params).then(data => data.data);
    }

    saveAmCommonCriteria(params) {
        return this.dataService.updateAmCommonCriteria(params).then(data => data.data);
    }

    deleteAmCommonCriteria(params) {
        return this.dataService.updateAmCommonCriteria(params).then(data => data.data);
    }

    static factory(dataService) {
        return new amCommonCriteriaService(dataService);
    }
}

amCommonCriteriaService.factory.$inject = ['dataService'];
export default amCommonCriteriaService;
