'use strict';
import $log from 'hlog';

class smDocumentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmDocuments(smIdntificationData) {
        return this.dataService.saveSmDocuments(smIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smDocumentsService(dataService);
    }
}

smDocumentsService.factory.$inject = ['dataService'];
export default smDocumentsService;
