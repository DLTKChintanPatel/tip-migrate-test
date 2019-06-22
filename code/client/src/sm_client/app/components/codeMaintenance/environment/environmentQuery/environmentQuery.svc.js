// LINT_TAG D4F32174F56D744A15E4C79AAE0CBFA5BFBB93B4F72C9AC57A1F17E90FF73A99
'use strict';

class EnvironmentQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEnvironmentList(params) {
        return this.dataService.getEnvironmentListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EnvironmentQueryService(dataService);
    }
}

EnvironmentQueryService.factory.$inject = ['dataService'];
export default EnvironmentQueryService;
