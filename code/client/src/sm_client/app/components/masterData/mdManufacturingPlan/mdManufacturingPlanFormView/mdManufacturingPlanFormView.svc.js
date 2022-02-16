// LINT_TAG C2C4E77C212D46BEBDB0FE8B320679AD5E8D1E908806ACA706A68E2EE47F22BA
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
                "caption":   lang.PLANNING_APPROVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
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
                "dataField": 'priorPlanOnHold',
                "caption":   lang.PRIOR_PLAN_ON_HOLD
            },
            {
                "alignment": 'center',
                "dataField": 'auditRevision',
                "caption":   lang.AUDIT_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTE_NUMBER
            }
        ];

        return columns;
    }

    static factory (dataService) {
        return new MdManufacturingPlanFormViewService(dataService);
    }
}

MdManufacturingPlanFormViewService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanFormViewService;
