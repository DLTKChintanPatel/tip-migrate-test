// LINT_TAG 25F7E771F072548EC423D79316491948E21D6103C731E425F6B9279F5FFA58F5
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
