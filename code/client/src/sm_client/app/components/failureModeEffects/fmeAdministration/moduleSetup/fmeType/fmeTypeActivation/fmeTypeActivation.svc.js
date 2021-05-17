// LINT_TAG DDBADA99831B192FE1EEDA0ECA3EBB4EE380B994200CF36AC1A02CB4C27B2C17
'use strict';

class FmeTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeTypeActivationService(dataService);
    }
}

FmeTypeActivationService.factory.$inject = [ 'dataService' ];

export default FmeTypeActivationService;