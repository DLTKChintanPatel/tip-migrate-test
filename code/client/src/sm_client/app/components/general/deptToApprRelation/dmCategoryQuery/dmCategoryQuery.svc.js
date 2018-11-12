// LINT_TAG 213B4D1B54924D902FF23582E46B74348E8EC5DBA645878D8D618EBC799CE22E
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
