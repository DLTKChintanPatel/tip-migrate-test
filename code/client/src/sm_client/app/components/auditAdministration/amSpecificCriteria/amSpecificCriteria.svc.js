// LINT_TAG CF269D43290681BFEDD350028E234E729D498078EBDCA4F02B4951914F99B866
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
