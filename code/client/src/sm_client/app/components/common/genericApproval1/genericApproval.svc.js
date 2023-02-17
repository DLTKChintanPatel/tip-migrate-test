// LINT_TAG 88F5945D3537B285D3966AE949493CF4A4B1EF4D6CCB07C259FDB6D73DCF90EE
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

    readyForApproval(request) {
        return this.dataService.readyForPlanApproval(request).then(result => result.data);
    }

    cancelApproval(request) {
        return this.dataService.cancelPlanApproval(request).then(result => result.data);
    }

    getMfgPlanByNumberAndRevision(request) {
        return this.dataService.getMfgPlanByNumberAndRevision(request).then(result => result.data);
    }

    getWoApprovalValidationResult(request) {
        return this.dataService.getWoApprovalValidationResult(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang, $scope, $compile, planItem, showAssignOrder) {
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
                "caption":   planItem == 'WORK ORDER' ? lang.CHANGE_NUM : lang.REVISION,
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
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption":   lang.ASSIGN_ORDER,
                "isVisible": showAssignOrder,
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
