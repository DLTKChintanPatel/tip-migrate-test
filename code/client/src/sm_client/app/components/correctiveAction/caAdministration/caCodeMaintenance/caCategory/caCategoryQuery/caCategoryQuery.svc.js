// LINT_TAG 378EE5B93667C6706B6352BCAF1762B33981E69EF399605C8DA71EDAEEDC1C0D
'use strict';

class cacategoryQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findDMCategory(params) {
        return this.dataService.findDMCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new cacategoryQueryService(dataService);
    }
}

cacategoryQueryService.factory.$inject = ['dataService'];
export default cacategoryQueryService;
