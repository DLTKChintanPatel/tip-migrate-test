// LINT_TAG A65FBB29D710AA2A1C0D5C0E80425B88E4B6FE679B545A2E2D73CBA1117FED8B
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