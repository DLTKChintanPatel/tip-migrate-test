// LINT_TAG 5A8B0BD509478AB75267CA3F3743BF8838E11A0792DF503C9B53A3381BC5AA40
'use strict';

class ActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ActivationService(dataService);
    }
}

ActivationService.factory.$inject = ['dataService'];
export default ActivationService;
