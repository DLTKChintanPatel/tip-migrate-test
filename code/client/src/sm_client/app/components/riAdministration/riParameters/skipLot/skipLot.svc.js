// LINT_TAG 26E2E089359CEE551B548ECA88AC0F1EE5434FFDCCB6C66D8BD6FC92C08985E9
'use strict';

class SkipLotService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SkipLotService(dataService);
    }
}

SkipLotService.factory.$inject = ['dataService'];
export default SkipLotService;
