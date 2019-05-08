// LINT_TAG 7F0845FF1E9A7E81478DC245B210AFA0571332F6F2313DEB09475BF93239E003
'use strict';
import $log from 'hlog';

class gaApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGAApprovalsData(param) {
        return this.dataService.getGAApprovals(param).then(result => result.data);
    }

    createUpdatePlanApprovals(param) {
        return this.dataService.createUpdatePlanApprovals(param).then(result => result.data);
    }

    validateApprovedGrp(param) {
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemoText(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.saveUpdateApprovalComments(request).then(result => result.data);
    }

    sortApprovals(request) {
        return this.dataService.sortPlanApprovals(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let defaultColumnConfig = {
            "allowFiltering": false,
            "allowGrouping":  false,
            "allowSearch":    false,
            "allowSorting":   false
        };
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.RESPONSIBLE_APPRO,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'transactionCompleted',
                "caption":   lang.TRANSACT_COMPLETE,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'transactedBy',
                "caption":   lang.TRANSACTED_BY,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang.APPROVAL_STATUS,
                ...defaultColumnConfig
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
