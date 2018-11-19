// LINT_TAG 6E5826B3EB620A6FB5EE1E80D81D9B02EAC2D0E67BB1B99919975BEC46AD3EAC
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