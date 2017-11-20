'use strict';
import $log from 'hlog';

class smAddressService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmAddress(smIdntificationData) {
        return this.dataService.saveSmAddress(smIdntificationData).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    validateInternalContact(params){
        return this.dataService.validateAssignToData(params, true).then(result => result.data);
    }

    static factory(dataService) {
        return new smAddressService(dataService);
    }
}

smAddressService.factory.$inject = ['dataService'];
export default smAddressService;
