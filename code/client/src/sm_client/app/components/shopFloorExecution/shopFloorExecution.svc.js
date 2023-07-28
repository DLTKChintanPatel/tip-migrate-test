// LINT_TAG 1874E6C0492D2C8E115FE6E29C562551938A37B347C61BF783729709C6338663
'use strict';
import $log from 'hlog';
import moment from 'moment';

class ShopFloorExecutionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateSpcSession(request) {
        return this.dataService.saveOrUpdateSpcSession(request).then(result => result.data);
    }

    registerSpcNumResults(request) {
        return this.dataService.registerSpcNumResults(request).then(result => result.data);
    }

    getSpcSetup(request) {
        return this.dataService.getSpcSetup(request).then(result => result.data);
    }

    listSpcCriteria(request) {
        return this.dataService.listCriteria(request).then(result => result.data);
    }

    validateUserSkillLevelForOperation(request) {
        return this.dataService.validateUserSkillLevelForOperation(request).then(result => result.data);
    }

    getWitnessTransList(params) {//not used, for later witness work.
        return this.dataService.getWitnessTransList(params).then(result => result.data);
    }

    saveSFEWitnessData(params) {
        return this.dataService.saveSFEWitnessData(params).then(result => result.data);
    }

    getOpNonWitnessedAsssignedSN(params) {
        return this.dataService.getOpNonWitnessedAsssignedSN(params).then(result => result.data);
    }

    getOpWitnessedComplete(params) {
        return this.dataService.getOpWitnessedComplete(params).then(result => result.data);
    }

    getOpNonWitnessedSn(params) {
        return this.dataService.getOpNonWitnessedSn(params).then(result => result.data);
    }

    getOpWitnessTransList(params) {
        return this.dataService.getOpWitnessTransList(params).then(result => result.data);
    }

    getOpWitnessTransListWithLoginIdDetails(params) {
        return this.dataService.getOpWitnessTransListWithLoginIdDetails(params).then(result => result.data);
    }

    updateOperationNotes(request) {
        return this.dataService.updateOperationNotes(request).then(result => result.data);
    }

    getSavedCustomElementDataForSn(request) {
        return this.dataService.getSavedCustomElementDataForSn(request).then(result => result.data);
    }

    saveCustomElementDataForSn(request) {
        return this.dataService.saveCustomElementDataForSn(request).then(result => result.data);
    }

    getSavedCustomElementDataForSnAll(request) {
        return this.dataService.getSavedCustomElementDataForSnAll(request).then(result => result.data);
    }

    getMinStepSn(request) {
        return this.dataService.getMinStepSn(request).then(result => result.data);
    }

    getWorkOrderOperationStep(request) {
        return this.dataService.getWorkOrderOperationStep(request).then(result => result.data);
    }

    startWorkOrderOperation(request) {
        return this.dataService.startWorkOrderOperation(request).then(result => result.data);
    }

    reverseOperationStatus(params) {
        return this.dataService.reverseOperationStatus(params).then(result => result.data);
    }

    getLoginIdQueryResult(params) {
        return this.dataService.getLoginIdQueryResult(params).then(result => result.data);
    }

    getSFEInstructionData(request) {
        return this.dataService.getSFEInstructionData(request).then(result => result.data);
    }

    getTraceableConfigList ( params ) {
        return this.dataService.getTraceableConfigList( params ).then( result => result.data );
    }

    deletePieceData ( params ) {
        return this.dataService.deletePieceData( params ).then( result => result.data );
    }

    getSavedCustomDataForAllRevision(params) {
        return this.dataService.getSavedCustomDataForAllRevision(params).then(result => result.data);
    }

    getGCategoryList(params) {
        return this.dataService.getGCategoryList(params).then(result => result.data);
    }

    saveOrUpdateActionItem(params) {
        return this.dataService.saveOrUpdateActionItem(params).then(result => result.data);
    }

    getActionItemHistory(params) {
        return this.dataService.getActionItemHistory(params).then(result => result.data);
    }

    recordLockStatus(params) {
        return this.dataService.recordLockStatus(params).then(result => result.data);
    }

    lockRecord(params) {
        return this.dataService.lockRecord(params).then(result => result.data);
    }

    unLockRecord(params) {
        return this.dataService.unLockRecord(params).then(result => result.data);
    }

    checkWorkOrderAllocationStatus(params) {
        return this.angularDataService.checkWorkOrderAllocationStatus(params).then(result => result.data);
    }

    getWitnessHistListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'whoWitnessed',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dateWitnessed',
                "caption":   lang.DATE_WITNESSED
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.WITNESS_QUANTITY
            },
        ];
        return columns;
    }

    getOpListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang.OPERATION_CODE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.OPERATION_CODE_DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    if (options.data.ncFlagCount > 0) {
                        container.addClass('tip-red-background');
                    } else if (options.data.ncClosedFlagCount > 0) {
                        container.addClass('tip-purple-background');
                    } else if (options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            container.addClass('tip-light-gray-background');
                        } else {
                            container.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C") {
                        container.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0)) {
                        container.addClass('tip-orange-background');
                    } else if (options.data.operationStatus == "S") {
                        container.addClass('tip-yellow-background');
                    }
                    //container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                    if (options.data.operationStatus  && options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            container[0].innerText = lang.PARENT_OPERATION;
                        } else {
                            container[0].innerText = lang.WAITING;
                        }
                    } else if (options.data.operationStatus  && options.data.operationStatus == "S") {
                        container[0].innerText = lang.STARTED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "C") {
                        container[0].innerText = lang.COMPLETED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "A") {
                        container[0].innerText = lang.ALTERNATE;
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang.REQUIRE_TOOL_NUMBER_ENTRY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },

            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "visible":   false,
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'reqSfeWitness',
                "width":     140,
                "caption":   lang.SFE_OP_WITNESS_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'alternateGrp',
                "caption":   lang.ALTERNATE_GROUP
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR_ASSIGNED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalRunHours',
                "caption":      lang.TOTAL_RUN_HOURS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'mfgPercentageCmplt',
                "caption":      lang.MFG_PERCENTAGE_COMPLETE,
                "allowEditing": false,
                "cssClass":     'readonly'
            }

        ];
        return columns;
    }

    // merge problem?
    getLowerLevelGridColumns(self, userCanEdit, isSerialized, sendWoMaterialTransactToOracle) {
        let lang = self.vari[0];
        $log.info("getLowerLevelGridColumns: ", userCanEdit);
        let businessUnitObj = this.dataService.getUser().getUserData().businessUnitObj;
        let serialNumberLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let lotCodeLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.STEP_ORDER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.SUB_STEP_ORDER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ulWorkOrder',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.UPPER_LEVEL_WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.UPPER_LEVEL_SERIAL_NUMBER,
                "visible":      isSerialized
            },
            {
                "alignment":    'center',
                "dataField":    'ulLotCode',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.UPPER_LOT_CODE,
                "visible":      !isSerialized
            },
            {
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.COMPONENT_DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'ulQuantity',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.UPPER_LEVEL_QUANTITY
            }, {
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.LOWER_LEVEL_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang.LOWER_LEVEL_SERIAL_NUMBER,
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? serialNumberLookup : undefined,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.llSerialNumber;
                    if (options.data.traceBySerialNumber === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang.LOT_CODE,
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? lotCodeLookup : undefined,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.lotCode;
                    if (options.data.traceByLotCode === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'issuedQuantity',
                "dataType":     'number',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang.ISSUED_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'totalRequiredQuantity',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang.TOTAL_REQUIRED_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'totalIssuedQuantity',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang.TOTAL_ISSUED_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      lang.DATE_CODE,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.dateCode;
                    if (options.data.traceByDateCode === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      lang.HEAT_CODE,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.heatCode;
                    if (options.data.traceByHeatCode === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      lang.TRACE_CODE,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.traceCode;
                    if (options.data.traceByTraceCode === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.RECEIVER_NUMBER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.receiverNumber;
                    if (options.data.traceByReceiverNumber === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang.WORK_ORDER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.workOrder;
                    if (options.data.traceByWorkOrder === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'softwareRequired',
                "allowEditing":       userCanEdit,
                "caption":            lang.SOFTWARE_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.softwareRequired == 'T' || data.softwareRequired == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    let old = rowData.softwareRequired;
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                    if (newValue !== old) {
                        self.traceabilityEdited = true;
                        if (newValue === 'F') {
                            rowData.softwareType = 'N';
                        }
                        if (newValue === 'T') {
                            rowData.softwareType = 'C';
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": userCanEdit,
                "caption":      lang.SOFTWARE_TYPE,
                "lookup":       {
                    "dataSource": function (options) {
                        return {
                            "store":  self.softwareTypes,
                            "filter": options.data ? [ "SOFTREQ", "=", options.data.softwareRequired ] : null
                        };
                    },
                    "valueExpr":   "ID",
                    "displayExpr": "Name"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": userCanEdit,
                "caption":      lang.SOFTWARE_NAME,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.softwareCscName;
                    if (options.data.softwareRequired === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": userCanEdit,
                "caption":      lang.SOFTWARE_VERSION,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.softwareVersion;
                    if (options.data.softwareRequired === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataType":     'date',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "dataField":    'shelfLifeExpiration',
                "caption":      lang.SHELF_LIFE_EXPIRATION,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.shelfLifeExpiration;
                    if (options.data.traceByShelfLife === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataType":     'date',
                "allowEditing": userCanEdit,
                "dataField":    'shelfLifeWipExpiration',
                "caption":      lang.SHELF_LIFE_WIP_EXPIRATION,
                "cellTemplate": function (container, options) {
                    let formattedDateTime = '';
                    if (options.data.shelfLifeWipExpiration) {
                        let dateObj = new Date(options.data.shelfLifeWipExpiration);
                        formattedDateTime = moment(dateObj).format("MM/DD/YYYY, hh:mm A");
                    }

                    container[0].innerText = formattedDateTime;
                    if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang.INVENTORY_ITEM_NUMBER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.inventoryItemNumber;
                    if (options.data.traceByInventoryItemNumber === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "allowEditing": userCanEdit && !sendWoMaterialTransactToOracle,
                "caption":      lang.CONTAINER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.container;
                    if (options.data.traceByInventoryItemNumber === 'T') {
                        container.addClass('tip-required-traceability-blue-background');
                    } else if (self.isTraceabilityReadOnly(options.data)) {
                        container.addClass('readonly');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cureStepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.CURE_STEP_ORDER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'cureSubStepOrder',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.CURE_SUB_STEP_ORDER,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_DATE_CODE,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByDateCode == 'T' || data.traceByDateCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_HEAT_CODE,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByHeatCode == 'T' || data.traceByHeatCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_LOT_CODE,
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByLotCode == 'T' || data.traceByLotCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_RECEIVER_NUMBER,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_SHELF_LIFE,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByShelfLife == 'T' || data.traceByShelfLife == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_TRACE_CODE,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByTraceCode == 'T' || data.traceByTraceCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_UID,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByUid == 'T' || data.traceByUid == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_WORK_ORDER,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByInventoryItemNumber',
                "allowEditing":       false,
                "caption":            lang.TRACE_BY_INVENTORY_ITEM_NUMBER,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByInventoryItemNumber == 'T' || data.traceByInventoryItemNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang.LL_SUPPLY_TYPE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'ulInventoryItemNumber',
                "caption":      lang.UPPER_LEVEL_INVENTORY_ITEM_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": userCanEdit && self.snPwadmin && self.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang.LOWER_LEVEL_DESIGN_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "caption":      lang.LOWER_LEVEL_BUILD_REVISION,
                "allowEditing": userCanEdit
            },
            {
                "alignment":          'center',
                "dataField":          'allowRevDifference',
                "allowEditing":       userCanEdit && self.snPwadmin && self.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":            lang.ALLOW_REVISION_DIFFERENCE,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowRevDifference == 'T' || data.allowRevDifference == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llCustCode',
                "caption":      lang.CUSTOMER_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentFindNumber',
                "caption":      lang.COMPONENT_FIND_NUMBER,
                "allowEditing": false
            },
        ];
        return columns;
    }

    getSpcDataEntryGridColumns(lang, element) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'piece',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.PIECE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'variable',
                "dataType":     'number',
                "allowEditing": true,
                "visible":      true,
                "caption":      lang.VARIABLE,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getSpcDataEntryCellClass(options.data.variable, element.minimum, element.maximum));
                    container[0].innerText = options.data.variable || "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      true,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      true,
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getInvItemNumberGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang.INVENTORY_ITEM_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "dataType":  'date',
            "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'date',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeWipExpirationDate',
            "dataType":  'date',
            "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
        }
        ];
        return columns;
    }

    getAllCustomElements(params) {
        $log.info("getAllCustomElements");
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getMaterialExpirViewOverrideGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang.LOGINID
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang.DATE
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang.COMMENTS
            },
        ];
        return columns;
    }

    getMaterialExpirViewOverrideList(params) {
        return this.dataService.getMaterialExpirViewOverrideList(params).then(result => result.data);
    }

    getTimeLapseInfoGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "dataType":     'number',
                "caption":      lang.DURATION_IN_MINUTES,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getTimeLapseCellBackgroundColor(options.data.duration,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    container[0].innerText = options.data.duration || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang.MIN_DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang.MAX_DURATION
            }
        ];

        return columns;
    }

    getSpcDataEntryCellClass(value, minValue, maxValue) {
        if (value) {
            if ((minValue === 0 || minValue) && (value < minValue)) {
                return 'tip-red-background';
            }
            if ((maxValue === 0 || maxValue) && (value > maxValue)) {
                return 'tip-red-background';
            }
        }
        return "";
    }

    getTimeLapseCellBackgroundColor(value, minValue, maxValue, warnValue) {
        if (value) {
            if (!minValue) {
                if (!maxValue) {
                    return 'tip-green-background';
                } else if (value > warnValue && value < maxValue) {
                    return 'tip-yellow-background';
                } else if (value < maxValue) {
                    return 'tip-green-background';
                } else if (value > maxValue) {
                    return 'tip-red-background';
                }
            } else if (value < minValue) {
                return 'tip-red-background';
            } else if (value > warnValue && value < maxValue) {
                return 'tip-yellow-background';
            } else if (value < maxValue) {
                return 'tip-green-background';
            } else if (value > maxValue) {
                return 'tip-red-background';
            }
        }

        return "";
    }

    getTimeLapseInfoGridData(params) {
        return this.dataService.getTimeLapseOperationData(params).then(result => result.data);
    }

    getTimeLapseCompletionGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'elapsedTime',
                "dataType":     'number',
                "caption":      lang.ELAPSED_TIME,
                "cellTemplate": (container, options) => {
                    container.addClass(this.getTimeLapseCellBackgroundColor(options.data.elapsedTime,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    container[0].innerText = options.data.elapsedTime || "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang.MIN_DURATION
            },
            {
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang.MAX_DURATION
            }
        ];

        return columns;
    }

    getTimeLapseCommencementGridColumns(lang) {
        var columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'completionDate',
                "dataType":  'datetime',
                "caption":   lang.COMPLETION_DATE_TIME
            }
        ];

        return columns;
    }

    checkForTimeLapseWarning(params) {
        return this.dataService.getTimeLapseWarningData(params).then(result => result.data);
    }

    //Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
    dateToFrmtDateDetailedWithoutAmPm(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes);
            return frmtDate;
        } else {
            return null;
        }
    }

    getLowerLevelTransactionMaterialGridColumns (lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'subinventory',
                "caption":   lang.STOCKROOM
            },
            {
                "alignment": "center",
                "dataField": 'locatorId',
                "caption":   lang.LOCATION
            },
            {
                "alignment": "center",
                "dataField": 'locationDescription',
                "caption":   lang.LOCATION_DESC
            },
            {
                "alignment": "center",
                "dataField": 'row',
                "caption":   lang.ROW
            },
            {
                "alignment": "center",
                "dataField": 'rack',
                "caption":   lang.RACK
            },
            {
                "alignment": "center",
                "dataField": 'bin',
                "caption":   lang.BIN
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": "center",
                "dataField": 'task',
                "caption":   lang.TASK
            },
            {
                "alignment": "center",
                "dataField": 'lotNumber',
                "caption":   lang.LOT_CODE
            },

            {
                "alignment": "center",
                "dataField": 'expirationDate',
                "dataType":  'date',
                "caption":   lang.EXPIRATION
            },
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'transactionQuantity',
                "caption":   lang.AVAILABLE_QUANTITY
            },
            {
                "alignment": "center",
                "dataField": 'planningGroup',
                "caption":   lang.PLANNING_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'invAbbr',
                "caption":   lang.INV_ABBREV
            },
            {
                "alignment":          "center",
                "dataField":          'commonStockFl',
                "caption":            lang.COMMON_INVENTORY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.commonStockFl === 'Y' || data.commonStockFl === true) ? true : false;
                    return cellvalue;
                },
            },
        ];
    }

    getLowerLevelTransactionTypeList(params) {
        return this.dataService.getLowerLevelTransactionTypeList(params).then(result => result.data);
    }

    getLowerLevelTransactMaterialGridData(params) {
        return this.dataService.getLowerLevelTransactMaterialGridData(params).then(result => result.data);
    }

    updateLotTransactionRecord(params) {
        return this.dataService.updateLotTransactionRecord(params).then(result => result.data);
    }

    updateSnTransactionRecord(params) {
        return this.dataService.updateSnTransactionRecord(params).then(result => result.data);
    }

    createOutboundRecordNonTcm(params) {
        return this.dataService.createOutboundRecordNonTcm(params).then(result => result.data);
    }

    createOrUpdateGWorkOrdersPickListRecord(params) {
        return this.dataService.createOrUpdateGWorkOrdersPickListRecord(params);
    }

    getSfeBatchRecords(params) {
        return this.dataService.getSfeBatchRecords(params).then(result => result.data);
    }

    getSfeBatchPartialCompletionGridColumns(lang) {
        let columns = [
            {
                "alignment":          "center",
                "dataField":          'status',
                "caption":            lang.BATCH_STATUS,
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.status == 'O' ? "Open" : "Complete";
                    return cellvalue;
                },
            },
            {
                "alignment": "center",
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": "center",
                "dataField": 'batchNumber',
                "caption":   lang.BATCH_NUMBER
            },
        ];

        return columns;
    }

    getAllCustomElementsInBatch(params) {
        return this.dataService.getAllCustomElementsInBatch(params).then(result => result.data);
    }

    validateLowerTcForSingleUseItemNumber(params) {
        return this.dataService.validateLowerTcForSingleUseItemNumber(params).then(result => result.data);
    }

    getDuplicateInventoryWarningGridConfigColumns(lang) {
        return [ {
            "alignment":    "center",
            "dataField":    "ulPartNumber",
            "caption":      lang.UPPER_LEVEL_PART_NUMBER,
            "allowEditing": false
        },
        {
            "alignment":    "center",
            "dataField":    "ulSerialNumber",
            "caption":      lang.UPPER_LEVEL_SERIAL_NUMBER,
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "workOrder",
            "caption":      lang.UPPER_LEVEL_WORK_ORDER,
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "lotCode",
            "caption":      lang.LOT_CODE,
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "inventoryItemNumber",
            "caption":      lang.INVENTORY_ITEM_NUMBER,
            "allowEditing": false,
        }
        ];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ShopFloorExecutionService(dataService);
    }

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    overrideDataSegment(params) {
        return this.dataService.overrideDataSegment(params).then(result => result.data);
    }

    getDataSegmentOverrideList(params) {
        return this.dataService.getDataSegmentOverrideList(params).then(result => result.data);
    }

    getAttachment(request) {
        return this.dataService.getAttachment(request).then(result => result.data);
    }

    getWoBOM(request) {
        return this.dataService.getWoBOM(request).then(result => result.data);
    }

    getBomGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang.CUSTOMER_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang.QUANTITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'traceBySerialNumber',
                "caption":   lang.TRACE_BY_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByLotCode',
                "caption":   lang.TRACE_BY_LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByDateCode',
                "caption":   lang.TRACE_BY_DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByReceiverNumber',
                "caption":   lang.TRACE_BY_RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByHeatCode',
                "caption":   lang.TRACE_BY_HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByTraceCode',
                "caption":   lang.TRACE_BY_TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByUid',
                "caption":   lang.TRACE_BY_UID
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang.COMPONENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentRelease',
                "caption":   lang.COMPONENT_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentReleaseDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_RELEASE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang.MAKE_OR_BUY
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectStartDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectEndDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'traceByShelfLife',
                "caption":   lang.TRACE_BY_SHELF_LIFE
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang.SUPPLY_TYPE,
                "allowEditing": false
            }
        ];
        return columns;
    }
}

ShopFloorExecutionService.factory.$inject = [ 'dataService' ];
export default ShopFloorExecutionService;
