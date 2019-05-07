// LINT_TAG C5D7A0BF758250D2CC17FA1315659F89DCE18A312B40E529124356A118E0FFCB
'use strict';
import $log from 'hlog';

class gaApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGAApprovalsData(param) {
        return this.dataService.getGAApprovals(param).then(result => result.data);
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
                "dataField": 'approvedBy',
                "caption":   lang.RESPONSIBLE_APPRO
            },
            {
                "alignment": 'center',
                "dataField": 'transactionCompleted',
                "caption":   lang.TRANSACT_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'transactedBy',
                "caption":   lang.TRANSACTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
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
