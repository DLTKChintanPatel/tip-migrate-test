// LINT_TAG A55C843D4960185FA7A1181C31A5B28D26A43C5462280DD2724E8206DDC8BD2E
'use strict';

class ChProcessReportTypeBodyAndClosingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChProcessReportTypeBodyAndClosingService(dataService);
    }
}

ChProcessReportTypeBodyAndClosingService.factory.$inject = ['dataService'];
export default ChProcessReportTypeBodyAndClosingService;