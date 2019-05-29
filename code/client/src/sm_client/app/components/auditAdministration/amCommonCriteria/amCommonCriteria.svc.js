// LINT_TAG 18010E8A0D0A1483E2547E9E6A56695E71449A310FD0E6C504D8FFE5EDC4AE83
'use strict';
import $log from 'hlog';

class amCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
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

amCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default amCommonCriteriaService;
