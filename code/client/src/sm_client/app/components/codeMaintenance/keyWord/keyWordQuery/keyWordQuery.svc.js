// LINT_TAG B00A3447E9EB3A12933E65E0576DE84092A63F3DAF6DC56B2BDE4ACFEFCCAD07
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
