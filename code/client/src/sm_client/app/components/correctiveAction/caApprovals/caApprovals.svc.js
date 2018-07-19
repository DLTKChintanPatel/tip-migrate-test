'use strict';
import $log from 'hlog';

class caApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCAApprovalsData(param) {
        return this.dataService.getCAApprovals(param).then(result => result.data);
    }

    markNotApplicable(param){
        return this.dataService.createOrUpdateCaApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCAApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request){
        return this.dataService.sortCaApprovals(request).then(result => result.data);
    }

      static factory(dataService) {
        return new caApprovalsService(dataService);
    }
}

caApprovalsService.factory.$inject = ['dataService'];
export default caApprovalsService;
