// LINT_TAG F87613582B2C63E01736848CDC82994F975989C3CECE7671362332F0C22E28B2
'use strict';
import $log from 'hlog';

class dmApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDmApprovalsData(param) {
        return this.dataService.getDmApprovals(param).then(result => result.data);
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
        return this.dataService.sortDmApprovals(request).then(result => result.data);
    }

      static factory(dataService) {
        return new dmApprovalsService(dataService);
    }
}

dmApprovalsService.factory.$inject = ['dataService'];
export default dmApprovalsService;
