// LINT_TAG E69223029D07F83364EB2A66A8DB0A47AAE5D367E6EEB60FC17183C3219574AA
'use strict';

class GeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new GeneralService(dataService);
    }
}

GeneralService.factory.$inject = ['dataService'];
export default GeneralService;
