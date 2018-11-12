// LINT_TAG F255F6BE0C4B8BECFF9862F35B281559C5BCC20B7C335E2E25C86A627A9DF733
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }
}

RIInitiationService.factory.$inject = ['dataService'];
export default RIInitiationService;
