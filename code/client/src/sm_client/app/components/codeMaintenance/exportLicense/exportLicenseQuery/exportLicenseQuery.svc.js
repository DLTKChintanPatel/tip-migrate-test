// LINT_TAG D9B775AAAF373FFEA8D87CB2C904549F395C238DC41DE205BE1EB7B76172C423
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
