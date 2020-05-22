// LINT_TAG 738354DC7B34A501D82D2DA8369D6B60BEA2053326025B05DBC55D7D29A83ED
'use strict';

class gtAssetHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request) {
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    getAssetNumber(request) {
        return this.dataService.getGTMasterRecord(request).then(result => result.data);
    }

    static factory (dataService) {
        return new gtAssetHistoryService(dataService);
    }
}

gtAssetHistoryService.factory.$inject = [ 'dataService' ];
export default gtAssetHistoryService;