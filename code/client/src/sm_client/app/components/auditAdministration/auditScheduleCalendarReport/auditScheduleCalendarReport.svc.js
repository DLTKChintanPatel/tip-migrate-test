// LINT_TAG EC4AAC48EFF6B7BC3CBA4A628B17F654B6EDD418C406025FE5C5931578A7ABAD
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