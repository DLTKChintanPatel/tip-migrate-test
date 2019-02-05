// LINT_TAG 78BF316789D3FDF4A05F9A5C06AA9D49098FD748ACFFC5BCED1B2D3F3F8949A1
'use strict';

class ChForceCodeUsageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChForceCodeUsageService(dataService);
    }
}

ChForceCodeUsageService.factory.$inject = ['dataService'];
export default ChForceCodeUsageService;