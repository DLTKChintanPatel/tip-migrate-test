// LINT_TAG B00A3447E9EB3A12933E65E0576DE84092A63F3DAF6DC56B2BDE4ACFEFCCAD07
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
