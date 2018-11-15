// LINT_TAG 6B39CBD0AE2610A4220FFF65EC2224E6282CBDC8DAFF70CB0BDECB47BC13CD50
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