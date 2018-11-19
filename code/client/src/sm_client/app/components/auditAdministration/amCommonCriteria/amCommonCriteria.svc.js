// LINT_TAG 4FF6DEF4C9F9B750E3FA492A7FCA16754DB2B2F5A409FD5F32FCA8AC89E960FC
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
