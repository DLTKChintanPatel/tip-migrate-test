// LINT_TAG 1B96B1ED465F9B17F47E5EE03810F86BFC207122F2A20FAAE9D4FCD776F42A76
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