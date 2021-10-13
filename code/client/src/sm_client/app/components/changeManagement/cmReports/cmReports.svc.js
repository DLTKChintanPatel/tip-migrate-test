// LINT_TAG 22DEE36EF44DC0C0588E10A5FFCE84ACB14B7E7EBC4C2F82112B1E517B2157BD
'use strict';

class CmReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTypesForReport(param) {
        return this.dataService.getCmTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new CmReportsService(dataService);
    }
}

CmReportsService.factory.$inject = [ 'dataService' ];

export default CmReportsService;