// LINT_TAG A206B51D44B1F7B3EB55CF94277EB5C8992120CADE3973A718F213F6716DECE3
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
            "alignment": 'center',
            "dataField": 'planItem',
            "caption":   lang.PLAN_ITEM
        },
        {
            "alignment": 'center',
            "dataField": 'itemValue',
            "caption":   lang.ITEM_VALUE
        },
        {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'approvedBy',
            "caption":   lang.RESP_FOR_APPROVAL
        },
        {
            "alignment": 'center',
            "dataField": 'transactionCompleted',
            "dataType":  'date',
            "format":    'MM/dd/yyyy HH:mm',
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

    static factory (dataService) {
        return new MdManufacturingPlanApprovalService(dataService);
    }
}

MdManufacturingPlanApprovalService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanApprovalService;
