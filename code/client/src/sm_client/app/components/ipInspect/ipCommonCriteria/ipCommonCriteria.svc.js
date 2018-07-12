'use strict';
import $log from 'hlog';

class ipCommonCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ipCommonCriteriaService(dataService);
    }
}

ipCommonCriteriaService.factory.$inject = ['dataService'];
export default ipCommonCriteriaService;
