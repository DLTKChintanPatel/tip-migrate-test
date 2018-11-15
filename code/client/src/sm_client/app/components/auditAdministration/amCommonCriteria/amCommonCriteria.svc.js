// LINT_TAG 3AEB5388B8ACB497776F86EF29D3ED0DADC443048EA06219F12CDD0E5B9A2AA4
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
