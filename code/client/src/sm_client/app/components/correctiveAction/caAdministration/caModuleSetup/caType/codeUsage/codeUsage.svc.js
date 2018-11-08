// LINT_TAG DC157E5B0C1AEB835CBCE30858334DA57FCC581E4946EFA09296560ACA6D88E5
'use strict';

class CodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaProcessCodeListForCodeUsage(params) {
        return this.dataService.getCaProcessCodeListForCodeUsage(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CodeUsageService(dataService);
    }
}

CodeUsageService.factory.$inject = ['dataService'];
export default CodeUsageService;