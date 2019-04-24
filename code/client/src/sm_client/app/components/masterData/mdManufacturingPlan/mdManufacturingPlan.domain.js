'use strict';
const AP = new WeakMap();
class MdManufacturingPlanDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.lastQuery = {};
        this.addCol = {showLine: {'val': true, 'display': 'ACTIVE'}};
        this.currentManufacturingPlanListRecordIndex = 0;
        this.currentSelectedManufacturingPlanListRecord = {};
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];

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

        this.operationCodeListGridData = [
            {
               operationCode: 'Code1',
               operationDesc: 'Desc1',
               routeCode: 'route1'
            },
            {
                operationCode: 'Code2',
                operationDesc: 'Desc2',
                routeCode: 'route2'
            }
        ]

        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.query = {
            active: true
        }
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData.slice(),
            paginate: false
        });
    }

    static factory() {
        return new MdManufacturingPlanDomain();
    }
}

export default MdManufacturingPlanDomain;