// LINT_TAG D1714345802135CB3C375C569CC4895D4ABFB3FE8A74D34697935DAAAD9D4E7C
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
