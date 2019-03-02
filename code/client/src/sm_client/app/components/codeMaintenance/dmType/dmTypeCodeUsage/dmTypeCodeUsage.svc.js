'use strict';
import $log from 'hlog';

class dmTypeCodeUsageService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeCodeUsageService(dataService);
    }
}

dmTypeCodeUsageService.factory.$inject = ['dataService'];
export default dmTypeCodeUsageService;