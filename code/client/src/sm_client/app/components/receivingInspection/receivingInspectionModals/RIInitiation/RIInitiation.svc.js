// LINT_TAG 16E3C6AA90D375966CC7FF5E4949AA6D9DA134F50DFC2D64D8BE4F7820CBF569
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }

    getRiMaster(params) {
        return this.dataService.getRiMaster(params).then(result => result.data);
    }
}

RIInitiationService.factory.$inject = ['dataService'];
export default RIInitiationService;
