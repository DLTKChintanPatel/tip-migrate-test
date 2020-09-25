// LINT_TAG 6B588D00B238F72E3D914D9B7AE501F5556A11C687A1178094246CE3D2240AD1
'use strict';

class ApqReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTypesForReport(param) {
        return this.dataService.getApqTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqReportsService(dataService);
    }
}

ApqReportsService.factory.$inject = [ 'dataService' ];

export default ApqReportsService;