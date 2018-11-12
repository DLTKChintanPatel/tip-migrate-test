// LINT_TAG 9B84842625E11445D4D743D4E7CB232FDD9A64C7FF886F6499E0ED5517A6DFB7
'use strict';

class dmcategoryQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findDMCategory(params) {
        return this.dataService.findDMCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmcategoryQueryService(dataService);
    }
}

dmcategoryQueryService.factory.$inject = ['dataService'];
export default dmcategoryQueryService;
