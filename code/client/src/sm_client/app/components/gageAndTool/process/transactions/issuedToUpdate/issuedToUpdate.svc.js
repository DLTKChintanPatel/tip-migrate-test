// LINT_TAG E5A85E13543FBA0BFD42B783D8336FD80C14F2A3A87409BD706F6018A01EBBBF
'use strict';

class issuedToUpdateService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    AmTypeToCommCritAuditList(request){
        return this.dataService.AmTypeToCommCritAuditList(request).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    getGtToolUse(params){
        return this.dataService.getGtToolUse(params).then(result => result.data);
    }

    saveGtIssuedToUpdate(params){
        return this.dataService.saveGtIssuedToUpdate(params).then(result => result.data);
    }

    getGtType(params) {
        return this.dataService.getGtType(params).then(result => result.data);
    }
    
    static factory (dataService) {
        return new issuedToUpdateService(dataService);
    }
}

issuedToUpdateService.factory.$inject = ['dataService'];
export default issuedToUpdateService;
