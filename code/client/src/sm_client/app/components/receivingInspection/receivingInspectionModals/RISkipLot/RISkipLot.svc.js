// LINT_TAG BE3F7FB86C51C19FE01FE6608578BA5D5BA66367BABAA98BDE9A9A14AC44CC2C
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
