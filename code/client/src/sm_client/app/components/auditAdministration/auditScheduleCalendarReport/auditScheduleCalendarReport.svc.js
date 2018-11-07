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