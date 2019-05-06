// LINT_TAG 89FCBEB134100C8AF13D06CB5CB33A7DCD649C39CF4F9D499B469BBDDD9E6C2B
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

        this.changeEventList = [
            {
                "manufacturingChangeRecordPk": 1,
                "changeEvent":                 "R",
                "changed":                     "T",
                "whoModified":                 "admin",
                "dateModified":                null,
                "businessUnit":                "DEM",
                "approvalStatus":              "APPROVED"
            },
            {
                "manufacturingChangeRecordPk": 2,
                "changeEvent":                 "S",
                "changed":                     "F",
                "whoModified":                 "admin",
                "dateModified":                null,
                "businessUnit":                "DEM",
                "approvalStatus":              "APPROVED"
            },
            {
                "manufacturingChangeRecordPk": 1,
                "changeEvent":                 "O",
                "changed":                     "T",
                "whoModified":                 "admin",
                "dateModified":                null,
                "businessUnit":                "DEM",
                "approvalStatus":              "APPROVED"
            }
        ];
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
