// LINT_TAG B0BE07BB0FBB5C270B353D01F89AE217358C142D1492D34CE03EA60AF1C6A741
'use strict';

class keywordQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findKeyWord(params) {
        return this.dataService.findKeyWord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new keywordQueryService(dataService);
    }
}

keywordQueryService.factory.$inject = ['dataService'];
export default keywordQueryService;
