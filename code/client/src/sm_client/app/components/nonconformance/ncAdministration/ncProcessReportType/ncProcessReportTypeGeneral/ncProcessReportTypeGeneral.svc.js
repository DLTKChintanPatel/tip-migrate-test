// LINT_TAG C2EFF65EE1C8B708BA045957E020A4D31B21862B880C6C984EDB2CABFEF43640
'use strict';

class ncProcessReportTypeGeneralService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncProcessReportTypeGeneralService(dataService);
    }
}

ncProcessReportTypeGeneralService.factory.$inject = ['dataService'];
export default ncProcessReportTypeGeneralService;