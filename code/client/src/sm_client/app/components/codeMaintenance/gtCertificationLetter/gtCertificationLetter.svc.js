// LINT_TAG F12CC70F9E949D4877C6D4B5CEF1BAECCAD95D4DF0B6DF81EEF1AF2F2F47E2D3
'use strict';

class gtCertificationLetterService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new gtCertificationLetterService(dataService);
    }
}

gtCertificationLetterService.factory.$inject = ['dataService'];
export default gtCertificationLetterService;