'use strict';
import $log from 'hlog';

class dmTypeVoidRevReassignService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeVoidRevReassignService(dataService);
    }
}

dmTypeVoidRevReassignService.factory.$inject = ['dataService'];
export default dmTypeVoidRevReassignService;