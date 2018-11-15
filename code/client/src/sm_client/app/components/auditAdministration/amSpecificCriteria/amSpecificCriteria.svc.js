// LINT_TAG 1299A3DD344B60C63278712A00BC30111D1EF6B187376970019CEABDCBF393E9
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
        return this.dataService.saveAmSpecificCriteria(params).then(data => data.data);
    }

    deleteAmSpecificCriteria(params) {
        return this.dataService.deleteAmSpecificCriteria(params).then(data => data.data);
    }

    static factory(dataService) {
        return new amSpecificCriteriaService(dataService);
    }
}

amSpecificCriteriaService.factory.$inject = ['dataService'];
export default amSpecificCriteriaService;
