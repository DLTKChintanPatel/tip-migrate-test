// LINT_TAG 618615ED2DD3EBFCB1B7B81A779C7E4077AB26AC63593C8AF886A8BBB4113740
'use strict';

class AmTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new AmTypeActivationService(dataService);
    }
}

AmTypeActivationService.factory.$inject = ['dataService'];
export default AmTypeActivationService;