// LINT_TAG 1D663ED66FD16386D3DC4C1F6F50C9C00CB0AF2345A6E4ACBF06579B9102B93C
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
