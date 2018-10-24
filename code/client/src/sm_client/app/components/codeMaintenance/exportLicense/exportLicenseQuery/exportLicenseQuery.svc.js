// LINT_TAG CE2F4C18EAF2BBDB66F515FD3A82C6876AFB916E87AC5050B7801B1BA0E0E7B2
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
