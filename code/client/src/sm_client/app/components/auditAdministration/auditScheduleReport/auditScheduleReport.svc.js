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