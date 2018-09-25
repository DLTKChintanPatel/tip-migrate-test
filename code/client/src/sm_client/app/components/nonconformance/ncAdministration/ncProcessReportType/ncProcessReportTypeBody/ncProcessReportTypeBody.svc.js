// LINT_TAG 335E1876CE720DED7B6E917FEB3B273B184FF7DA2EDF89820C30368BA0983510
'use strict';

class ncProcessReportTypeBodyService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeBodyService(dataService);
    }
}

ncProcessReportTypeBodyService.factory.$inject = ['dataService'];
export default ncProcessReportTypeBodyService;