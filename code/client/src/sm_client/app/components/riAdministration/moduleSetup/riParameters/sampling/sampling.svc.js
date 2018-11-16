// LINT_TAG 5B8F2645B7E0D8554C0FC50C7BF0AEB55F1A2E83002FDFC6FDAA31CF05E2CBED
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
