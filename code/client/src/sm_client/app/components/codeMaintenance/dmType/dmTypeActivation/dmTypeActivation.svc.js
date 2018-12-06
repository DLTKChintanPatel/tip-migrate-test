'use strict';
import $log from 'hlog';

class dmTypeActivationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeActivationService(dataService);
    }
}

dmTypeActivationService.factory.$inject = ['dataService'];
export default dmTypeActivationService;