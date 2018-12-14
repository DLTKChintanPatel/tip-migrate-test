// LINT_TAG E98F072CCBF996547247C518C434F7AC0E0BD179A245FBC12A09E2BEF5E732DE
'use strict';

class SpcPastResultsDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SpcPastResultsDetailsService(dataService);
    }
}

SpcPastResultsDetailsService.factory.$inject = ['dataService'];
export default SpcPastResultsDetailsService;
