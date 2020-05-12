// LINT_TAG 1B0D55CC9FC188E1C3278BD9CA4C7104FDE3C9D5590DB5406DF0788A5A337FEE
'use strict';

class gtAssetHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request) {
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    getAssetNumberList(request) {
        return this.dataService.getGTMasterRecord(request).then(result => result.data);
    }

    static factory (dataService) {
        return new gtAssetHistoryService(dataService);
    }
}

gtAssetHistoryService.factory.$inject = [ 'dataService' ];
export default gtAssetHistoryService;