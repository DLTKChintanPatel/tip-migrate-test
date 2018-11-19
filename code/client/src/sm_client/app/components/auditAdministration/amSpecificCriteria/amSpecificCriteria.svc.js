// LINT_TAG B85256AEE55F377F1197AA76BEB04FC3997ED1DC029741EEBB1CA02B8D78915C
'use strict';
import $log from 'hlog';

class amSpecificCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryAmSpecificCriteria(params) {
        return this.dataService.queryAmSpecificCriteria(params).then(data => data.data);
    }

    saveAmSpecificCriteria(params) {
        return this.dataService.updateAmSpecificCriteria(params).then(data => data.data);
    }

    deleteAmSpecificCriteria(params) {
        return this.dataService.updateAmSpecificCriteria(params).then(data => data.data);
    }

    static factory(dataService) {
        return new amSpecificCriteriaService(dataService);
    }
}

amSpecificCriteriaService.factory.$inject = ['dataService'];
export default amSpecificCriteriaService;
