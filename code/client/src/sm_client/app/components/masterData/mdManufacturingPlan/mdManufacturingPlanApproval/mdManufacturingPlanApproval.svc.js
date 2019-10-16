// LINT_TAG 762E55BF85EF122A7DF54F15E3BF9DE8093999088C3D2D11A153B5F5627F5DCD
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
