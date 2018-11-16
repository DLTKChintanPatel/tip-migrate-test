// LINT_TAG B2528D9A0D61101598E830DA5324721F9DAF64318E602378DD15456830E039BF
'use strict';

class ValidationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ValidationService(dataService);
    }
}

ValidationService.factory.$inject = ['dataService'];
export default ValidationService;
