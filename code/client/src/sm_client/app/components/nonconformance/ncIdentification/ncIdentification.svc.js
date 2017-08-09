'use strict';
import $log from 'hlog';

class ncIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveNcIdentification(ncIdntificationData) {
        return this.dataService.saveCaIdentification(request).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ncIdentificationService(dataService);
    }
}

ncIdentificationService.factory.$inject = ['dataService'];
export default ncIdentificationService;
