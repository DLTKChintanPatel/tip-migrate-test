// LINT_TAG 6963E966D644E4C9BC07D7723C0B07B7CFC4B269F153528ABAE6831C59A1D3CD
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

    validatePassword(params) {
        return this.dataService.validatePassword(params).then(result => result.data);
    }
    
    static factory (dataService) {
        return new issuedToUpdateService(dataService);
    }
}

issuedToUpdateService.factory.$inject = ['dataService'];
export default issuedToUpdateService;
