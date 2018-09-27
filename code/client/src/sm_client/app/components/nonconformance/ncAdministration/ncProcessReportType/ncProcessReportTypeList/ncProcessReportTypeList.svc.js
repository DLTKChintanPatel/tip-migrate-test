// LINT_TAG 4A6214D4A7DAE7D1E61A1ABCBF8B9E4667B86628AFF2D30EBB426C669957AAD8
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