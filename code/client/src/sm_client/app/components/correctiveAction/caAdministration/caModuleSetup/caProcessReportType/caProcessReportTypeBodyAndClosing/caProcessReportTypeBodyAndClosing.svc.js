// LINT_TAG 1176C9C9EC4679EC78DECEF39A8201F53E1E29CECE1E4FC3E6874B0A006CA514
'use strict';

class CaProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaProcessReportTypeBodyAndClosingService(dataService);
    }
}

CaProcessReportTypeBodyAndClosingService.factory.$inject = ['dataService'];
export default CaProcessReportTypeBodyAndClosingService;