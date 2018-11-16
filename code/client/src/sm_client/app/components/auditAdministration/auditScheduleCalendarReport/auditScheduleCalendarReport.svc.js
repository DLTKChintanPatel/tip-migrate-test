// LINT_TAG 15E66AA7692C53E6BCCBCEAC86CE6A78CF10FEEF668836D4CB2F72CF4CB53FF1
'use strict';

class auditScheduleCalendarReportService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new auditScheduleCalendarReportService(dataService);
    }
}

auditScheduleCalendarReportService.factory.$inject = ['dataService'];
export default auditScheduleCalendarReportService;