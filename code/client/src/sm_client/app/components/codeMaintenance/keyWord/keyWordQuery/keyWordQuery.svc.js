// LINT_TAG E611746A2EC02320A895302E048D43451F73C736369574363EA17C7D5A73C9EE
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
