// LINT_TAG F72BA7A7578A7153FF2A50E505AF99B89769A476C90849AC910E4DE3BB2430DD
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
