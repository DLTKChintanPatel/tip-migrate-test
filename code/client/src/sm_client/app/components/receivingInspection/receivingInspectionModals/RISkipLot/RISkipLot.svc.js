// LINT_TAG B2C5B3315EFD5398FB13C386A4703DD4BD950955F669B2F94EC160A7FABA4B52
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
