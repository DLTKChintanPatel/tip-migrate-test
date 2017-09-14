'use strict';
import $log from 'hlog';

class smGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmGeneral(smIdntificationData) {
        return this.dataService.saveSmGeneral(smIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smGeneralService(dataService);
    }
}

smGeneralService.factory.$inject = ['dataService'];
export default smGeneralService;
