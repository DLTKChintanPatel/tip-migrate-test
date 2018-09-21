// LINT_TAG 9414985F2B137F1459EE51CBE4EA36E459B90847E0F1CCDB4E1752EC83FC8B2A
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