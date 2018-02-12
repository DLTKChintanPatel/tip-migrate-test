'use strict';
import $log from 'hlog';

class caIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveCaIdentification(caIdntificationData) {
        return this.dataService.saveCaIdentification(caIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    validateSupplier(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getLocationCodes(params){
        return this.dataService.getLocationCodeList(params).then(result => result.data);
    }

    getCaFactoryCodes(params){
        return this.dataService.getCaFactoryCodes(params).then(result => result.data)
    }

    static factory(dataService) {
        return new caIdentificationService(dataService);
    }
}

caIdentificationService.factory.$inject = ['dataService'];
export default caIdentificationService;
