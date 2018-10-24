// LINT_TAG E9A51C778283799298E5C85F9D6DE01C1D5B55794C49425B41CE8815C8D4CF2D
'use strict';

class exportlicenseQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findExportLicense(params) {
        return this.dataService.findExportLicense(params).then(result => result.data);
    }

    static factory(dataService) {
        return new exportlicenseQueryService(dataService);
    }
}

exportlicenseQueryService.factory.$inject = ['dataService'];
export default exportlicenseQueryService;
