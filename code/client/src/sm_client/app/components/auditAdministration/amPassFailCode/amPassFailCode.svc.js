// LINT_TAG 381B02BF8237567224805E522F9ED4B7CDEEEFC19B37334F5AB0351B1F18C024
'use strict';

class amPassFailCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new amPassFailCodeService(dataService);
    }
}

amPassFailCodeService.factory.$inject = ['dataService'];
export default amPassFailCodeService;