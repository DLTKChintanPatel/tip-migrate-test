// LINT_TAG C3B6FB083A68A388DF8B06D46A3AD231C47EAA067BAB38A9BAA91A991DC3749
'use strict';
import $log from 'hlog';

class gaApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGAApprovalsData(param) {
        return this.dataService.getCAApprovals(param).then(result => result.data);
    }

    markNotApplicable(param) {
        return this.dataService.createOrUpdateCaApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCAApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request) {
        return this.dataService.sortCaApprovals(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "caption":   lang.RESPONSIBLE_APPRO
            },
            {
                "alignment": 'center',
                "dataField": 'transactComplete',
                "caption":   lang.TRANSACT_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.TRANSACTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang.APPROVAL_STATUS
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new gaApprovalsService(dataService);
    }
}

gaApprovalsService.factory.$inject = [ 'dataService' ];
export default gaApprovalsService;
