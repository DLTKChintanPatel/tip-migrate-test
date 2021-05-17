// LINT_TAG 1B5045C0B2419C9B577E0CBDBA52819598AAE6B627D1EE33CB9E4F33C4D9BB5F
'use strict';

class FmeTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeTypeRelationsService(dataService);
    }
}

FmeTypeRelationsService.factory.$inject = [ 'dataService' ];
export default FmeTypeRelationsService;