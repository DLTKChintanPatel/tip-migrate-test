// LINT_TAG CA9E9A8939C6E502BDBAC410EFC6326749D8D5313F084C0DA39F7029DB2E5A8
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
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];
        this.mdSetup = {};
        this.defaultPlanningType = null;
        this.planningTypeList = [];
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
        this.planningApprovalTypeList =  [ "ABC", "ABCD", "JAKIR", "FFFFFFF", "NEW", "XYZ", "CURRENT", "MONIR" ];

        this.planApprovalGridData = [
            {
                "planItem":          'Item1',
                "itemValue":         'Value1',
                "revision":          'revision1',
                "respForApproval":   'resp1',
                "transactCompleted": 'trans1',
                "transactedBy":      'transBy1',
                "approvalStatus":    'status1'
            },
            {
                "planItem":          'Item2',
                "itemValue":         'Value2',
                "revision":          'revision2',
                "respForApproval":   'resp2',
                "transactCompleted": 'trans2',
                "transactedBy":      'transBy2',
                "approvalStatus":    'status2'
            }
        ];
        this.routingData = {};

        this.summeryChanges = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
    }

    static factory() {
        return new MdManufacturingPlanDomain();
    }
}

export default MdManufacturingPlanDomain;
