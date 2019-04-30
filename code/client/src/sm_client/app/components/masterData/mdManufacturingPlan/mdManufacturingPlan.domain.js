// LINT_TAG 49AE908F2962ECF8FEAAD2E8182E2238777278DCE28A41A537B489AC4BD3D47
'use strict';
const AP = new WeakMap();
class MdManufacturingPlanDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.isScreenReadOnly = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.currentSelectedRecordOriginalData = {};
        this.lastQuery = {};
        this.addCol = {showLine: {'val': true, 'display': 'ACTIVE'}};
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];
        this.mdSetup = {};
        this.planApprovalGridData = [
            {
                planItem: 'Item1',
                itemValue: 'Value1',
                revision: 'revision1',
                respForApproval: 'resp1',
                transactCompleted: 'trans1',
                transactedBy: 'transBy1',
                approvalStatus: 'status1'
            },
            {
                planItem: 'Item2',
                itemValue: 'Value2',
                revision: 'revision2',
                respForApproval: 'resp2',
                transactCompleted: 'trans2',
                transactedBy: 'transBy2',
                approvalStatus: 'status2'
            }
        ];
        this.routingData = {};

    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    static factory() {
        return new MdManufacturingPlanDomain();
    }
}

export default MdManufacturingPlanDomain;