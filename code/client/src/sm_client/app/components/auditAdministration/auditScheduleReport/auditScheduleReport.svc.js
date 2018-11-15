// LINT_TAG 234833152EA5D4E399AC7E98B98B1251129C4CEDB3BA86D45085E50AA68C4414
'use strict';

class auditScheduleReportService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new auditScheduleReportService(dataService);
    }
}

auditScheduleReportService.factory.$inject = ['dataService'];
export default auditScheduleReportService;