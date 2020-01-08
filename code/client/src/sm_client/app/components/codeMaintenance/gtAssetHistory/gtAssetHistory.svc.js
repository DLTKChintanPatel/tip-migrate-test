// LINT_TAG 8599EE825AC2A017092D220E9C38A3FCE69D6060F9BB6BBEAA1C4FC789135A11
'use strict';

class gtAssetHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request) {
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new gtAssetHistoryService(dataService);
    }
}

gtAssetHistoryService.factory.$inject = [ 'dataService' ];
export default gtAssetHistoryService;