// LINT_TAG BFF0CE8D2AE5D80F0AA1E9C9B35BDA1AE50BFAA3E96150E628AC7D99EE3A1688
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