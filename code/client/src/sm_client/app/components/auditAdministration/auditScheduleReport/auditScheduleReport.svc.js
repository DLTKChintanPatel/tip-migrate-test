// LINT_TAG CF262A67E6FD248F87962BA2F5BAD70FC3E8526CFE712AC8FA5497CF066D7F85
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