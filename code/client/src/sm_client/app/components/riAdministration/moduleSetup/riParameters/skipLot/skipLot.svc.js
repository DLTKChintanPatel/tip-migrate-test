// LINT_TAG 11EE237BEF3B9081392E20EC90ED9D466DD2767CD46CB076397C830C62DDE35E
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
