// LINT_TAG 74636E034977CA84B1D9DD8F4BAD4B6E6133FB548C2AE593CA4D8ADD8317752
'use strict';

class RISkipLotService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RISkipLotService(dataService);
    }

}

RISkipLotService.factory.$inject = ['dataService'];
export default RISkipLotService;
