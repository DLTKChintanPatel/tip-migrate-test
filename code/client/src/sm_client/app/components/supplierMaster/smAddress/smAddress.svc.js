// LINT_TAG 9115E2784F8533405F49C5EAF4A572E8DACCE834E410617DA25170ED6D2A5160
'use strict';
import $log from 'hlog';

class smAddressService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmAddress(smIdntificationData) {
        return this.dataService.saveSmAddress(smIdntificationData).then(result => result.data);
    }

    getSiteDetails(params) {
        return this.dataService.getSiteDetails(params).then(result => result.data);
    }

    getSiteDetailsList(params) {
        return this.dataService.getSiteDetailsList(params).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    validateInternalContact(params) {
        return this.dataService.validateAssignToData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new smAddressService(dataService);
    }
}

smAddressService.factory.$inject = [ 'dataService' ];
export default smAddressService;
