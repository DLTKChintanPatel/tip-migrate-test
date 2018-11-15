// LINT_TAG D763E508F651F80704DF6B91176F027D7796A0689B2F235FF8803F22E795D964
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