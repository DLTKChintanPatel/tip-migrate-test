// LINT_TAG 178BB5A5F672445E56B6D3FBAFC9AA0068E995B7385D948B0FF4B8727FBE6739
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