'use strict';

class amToCaRelationReportService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new amToCaRelationReportService(dataService);
    }
}

amToCaRelationReportService.factory.$inject = ['dataService'];
export default amToCaRelationReportService;