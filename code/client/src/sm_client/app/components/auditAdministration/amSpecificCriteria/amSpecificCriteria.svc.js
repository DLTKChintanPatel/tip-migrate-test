// LINT_TAG 5033612C7FF80E59874195B4BC8657F893A8BF0E9DA74C46BB2191B80ED7DD92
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
