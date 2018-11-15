// LINT_TAG 25A1E5B4F0EBCC7FAD2BC7B1419B3B8D2BF54C3C39FEAC4E0406D7D4259015F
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
