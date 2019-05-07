// LINT_TAG B6F9F825130B9394CB7BF92480F0CE6F28D2602948C70085CDCD4198751635B9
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
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowSorting": false
            },
            {
                "alignment":    'center',
                "dataField":    'approvedBy',
                "caption":      lang.RESPONSIBLE_APPRO,
                "allowSorting": false
            },
            {
                "alignment":    'center',
                "dataField":    'transactionCompleted',
                "caption":      lang.TRANSACT_COMPLETE,
                "allowSorting": false
            },
            {
                "alignment":    'center',
                "dataField":    'transactedBy',
                "caption":      lang.TRANSACTED_BY,
                "allowSorting": false
            },
            {
                "alignment":    'center',
                "dataField":    'planApprovalStatus',
                "caption":      lang.APPROVAL_STATUS,
                "allowSorting": false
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
