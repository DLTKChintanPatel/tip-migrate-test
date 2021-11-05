// LINT_TAG 737C3966F676EC915318D9BAC881DD66CABA725C17F395151B9D4D8C9855381
'use strict';

class SnReportsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTypesForReport(param) {
        return this.dataService.getCmTypesForReport(param).then(result => result.data);
    }

    static factory(dataService) {
        return new SnReportsService(dataService);
    }
}

SnReportsService.factory.$inject = [ 'dataService' ];

export default SnReportsService;