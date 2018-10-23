// LINT_TAG E8142E5552AEC3A8F2AE28A88B1816ECE8E881B01C090495A01000BA7580E5F9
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
