// LINT_TAG B14886A3D68BFE6209E22F566E2ED24F48A579566253E74467BF8E15A5919070
'use strict';

class ncProcessReportTypeGeneralService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeGeneralService(dataService);
    }
}

ncProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ncProcessReportTypeGeneralService;