'use strict';

class auditCompletionReportService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new auditCompletionReportService(dataService);
    }
}

auditCompletionReportService.factory.$inject = ['dataService'];
export default auditCompletionReportService;