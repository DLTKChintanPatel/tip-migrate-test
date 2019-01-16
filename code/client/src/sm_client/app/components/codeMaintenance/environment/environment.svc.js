// LINT_TAG 8F89E8A24EDC3E166FAE5745A2AC3D7B4203D39ACCA6D9DF533EAD89928FD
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
