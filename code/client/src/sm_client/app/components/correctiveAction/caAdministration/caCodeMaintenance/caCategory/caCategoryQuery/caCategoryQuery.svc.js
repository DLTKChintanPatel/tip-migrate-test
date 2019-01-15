// LINT_TAG 7FE7B046E871900E0A48190BC0540FD792083157F3B2903C18AE7EB0B8C71425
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
