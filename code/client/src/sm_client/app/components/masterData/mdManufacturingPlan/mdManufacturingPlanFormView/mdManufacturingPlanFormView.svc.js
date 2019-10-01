// LINT_TAG 287A6F7201DA510863A84C110A2209573D40720ED1DA96AC9D02FDD57683F6F8
'use strict';

class MdManufacturingPlanFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    saveUpdateManufacturingPlan(params) {
        return this.dataService.saveUpdateManufacturingPlan(params).then(result => result.data);
    }

    getSummaryChangesForPlan(params) {
        return this.dataService.getSummaryChangesForPlan(params).then(result => result.data);
    }

    getManufacturingPlanAudits(params) {
        return this.dataService.getManufacturingPlanAudits(params);
    }

    getAuditTrailListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang.PLAN_APPROVAL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang.PLANNING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang.PLAN_APPROVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            }
        ];
    }

    static factory (dataService) {
        return new MdManufacturingPlanFormViewService(dataService);
    }
}

MdManufacturingPlanFormViewService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanFormViewService;
