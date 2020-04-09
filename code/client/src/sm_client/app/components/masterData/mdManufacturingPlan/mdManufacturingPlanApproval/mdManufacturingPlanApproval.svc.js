// LINT_TAG ECDEB1A24EC002E56C9F7E8652AD5D42478EA4BA4656CF56A6B9F1241C7F9BC1
'use strict';

class MdManufacturingPlanApprovalService {
    constructor (dataService) {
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

    cancelPlanApproval(request) {
        return this.dataService.cancelPlanApproval(request).then(result => result.data);
    }

    getMfgPlanByNumberAndRevision(request) {
        return this.dataService.getMfgPlanByNumberAndRevision(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'planItem',
            "caption":      lang.PLAN_ITEM,
            "allowSorting": false
        },
        {
            "alignment":    'center',
            "dataField":    'itemValue',
            "caption":      lang.ITEM_VALUE,
            "allowSorting": false
        },
        {
            "alignment":    'center',
            "dataField":    'revision',
            "caption":      lang.RECORD_REVISION,
            "allowSorting": false
        },
        {
            "alignment":    'center',
            "dataField":    'approvedBy',
            "caption":      lang.RESP_FOR_APPROVAL,
            "allowSorting": false
        },
        {
            "alignment":    'center',
            "dataField":    'planRevision',
            "caption":      lang.PLAN_REVISION,
            "allowSorting": false
        },
        {
            "alignment":    'center',
            "dataField":    'transactionCompleted',
            "dataType":     'date',
            "format":       'MM/dd/yyyy HH:mm',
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

    static factory (dataService) {
        return new MdManufacturingPlanApprovalService(dataService);
    }
}

MdManufacturingPlanApprovalService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanApprovalService;
