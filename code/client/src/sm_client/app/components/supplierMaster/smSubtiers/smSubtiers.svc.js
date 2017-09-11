'use strict';
import $log from 'hlog';

class smSubtiersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmSubtiers(smIdntificationData) {
        return this.dataService.saveSmSubtiers(smIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smSubtiersService(dataService);
    }
}

smSubtiersService.factory.$inject = ['dataService'];
export default smSubtiersService;
