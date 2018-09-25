// LINT_TAG 56BC07CEA92FA5FD61C242B8829008FBFD589937A08A19D236DBE175219D5BD1
'use strict';

class ncProcessReportTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeListService(dataService);
    }
}

ncProcessReportTypeListService.factory.$inject = ['dataService'];
export default ncProcessReportTypeListService;