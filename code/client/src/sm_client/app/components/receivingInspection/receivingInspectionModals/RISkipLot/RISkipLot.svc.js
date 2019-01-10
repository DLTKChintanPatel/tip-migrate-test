// LINT_TAG C4714556E320796F906257EF11954DD7F728F8B19E4F64EDC3B87810109279BB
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
