// LINT_TAG E08EAAF78D3378DEA86421D4B202C4F38E8FFC79616C5F7755CB41E5530A2E21
'use strict';

class EnvironmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateEnvironment(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EnvironmentService(dataService);
    }
}

EnvironmentService.factory.$inject = ['dataService'];
export default EnvironmentService;
