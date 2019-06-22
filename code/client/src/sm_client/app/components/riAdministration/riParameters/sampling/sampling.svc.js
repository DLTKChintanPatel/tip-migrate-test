// LINT_TAG 3CB58B97659CC6BB8FC2D6DAABCC7BBE7AA004D7EBEEB9F6231648C975D2F5F
'use strict';

class SamplingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SamplingService(dataService);
    }
}

SamplingService.factory.$inject = ['dataService'];
export default SamplingService;
