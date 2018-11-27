// LINT_TAG 2F6F7BC5DDFE485956CA85482B3890ACF412690075763CF374B28FD41FA7AE2E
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