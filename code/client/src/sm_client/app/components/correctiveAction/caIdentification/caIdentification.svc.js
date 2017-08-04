'use strict';
import $log from 'hlog';

class caIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveCaIdentification(caIdntificationData) {
        return this.dataService.saveCaIdentification(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caIdentificationService(dataService);
    }
}

caIdentificationService.factory.$inject = ['dataService'];
export default caIdentificationService;
