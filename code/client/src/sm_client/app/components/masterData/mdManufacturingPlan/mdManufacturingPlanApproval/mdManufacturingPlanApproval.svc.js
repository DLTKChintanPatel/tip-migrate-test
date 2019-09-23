// LINT_TAG 1F4291CECF2B8C462CA05A21806971CC33936D207044E1A348621B67BE6F8B90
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
        let defaultColumnConfig = {
            "allowFiltering": false,
            "allowGrouping":  false,
            "allowSearch":    false,
            "allowSorting":   false
        };
        let columns = [ {
            "alignment": 'center',
            "dataField": 'planItem',
            "caption":   lang.PLAN_ITEM,
            ...defaultColumnConfig
        },
        {
            "alignment": 'center',
            "dataField": 'itemValue',
            "caption":   lang.ITEM_VALUE,
            ...defaultColumnConfig
        },
        {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang.REVISION,
            ...defaultColumnConfig
        },
        {
            "alignment": 'center',
            "dataField": 'approvedBy',
            "caption":   lang.RESP_FOR_APPROVAL,
            ...defaultColumnConfig
        },
        {
            "alignment": 'center',
            "dataField": 'transactionCompleted',
            "dataType":  'date',
            "format":    'MM/dd/yyyy HH:mm',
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

    static factory (dataService) {
        return new MdManufacturingPlanApprovalService(dataService);
    }
}

MdManufacturingPlanApprovalService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanApprovalService;
