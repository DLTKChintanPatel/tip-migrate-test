// LINT_TAG C25B6EB0AFFE57EFB05A69B0308195C681E7666619B8C51290D810807E3902A8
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
