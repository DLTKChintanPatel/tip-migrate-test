// LINT_TAG 79A2E9343AF1FA5470B58FE5BB7A156537D1B915F50718A0767CD4B5604C99CB
'use strict';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance
} from '../../../../grid/grid.controller';
import Enums from "../../../../common/enums";

let childScope = {};
let parentScope = {};
class MassUpdateWorkOrderController {
    constructor($stateParams, $state, $timeout, $scope, dataService, messageDialogBoxService) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.enums = new Enums();
        this.messageDialogBoxService = messageDialogBoxService;
        this.upperGridContainer = this.enums.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridContainer = this.enums.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        childScope = this;
        this.specificInstruction = {};
        this.routeCode = {};
        this.showWarningMessageFirst = false;
    }

    getSpecificInstructions() {
        let request = {
            "operationCode":  this.currentStep.operationCode,
            "partNumber":     this.currentWorkOrder.partNumber,
            "partRevision":   this.currentWorkOrder.partRevision,
            "workOrder":      this.currentStep.workOrder,
            "stepOrder":      this.currentStep.stepOrder,
            "subStepOrder":   this.currentStep.stepOrderSub,
            "routeCode":      this.currentWorkOrder.templateRouteCodeUsed,
            "routeNumber":    this.currentWorkOrder.templateRouteNumberUsed,
            "opcodeRevision": this.currentStep.opcodeRevision ? this.currentStep.opcodeRevision : 0,
            "businessUnit":   this.userData.businessUnit
        };

        this.dataService.getSFEInstructionData(request).then(result => result.data)
            .then(data => {
                if (data.message && data.messageType == 'ERROR') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.instructionConcatenated) {
                    this.instructionData = data;
                    this.setAttachment();
                    this.timeout(() => {
                        this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
                    }, 0);
                    this.attachmentSettings.attachmentGrp = 0;
                    this.attachmentSettings.businessUnit = this.userData.businessUnit;
                    this.attachmentSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp;
                    if (this.instructionData.nonViewableAttachments && this.instructionData.nonViewableAttachments.length) {
                        this.instructionData.nonViewableAttachments.forEach(grp => {
                            this.attachmentSettings.attachmentGrpList.push(grp);
                        });
                    }
                } else {
                    this.setAttachment();
                    this.timeout(() => {
                        this.specificInstructionText = "";
                    }, 0);
                }
            });
    }

    setAttachment() {
        this.attachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
    }

    setStepOrderAttachment(grp, businessUnit) {
        this.stepOrderAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        businessUnit,
            "attachmentGrp":       grp,
            "viewingDoc":          false,
        };
    }

    initialize() {
        this.upperGridData = [];
        this.applyOnce = false;
        this.upperGridConfig = this.getWorkOrderGridConfig();
        this.lowerGridData = [];
        this.lowerGridConfig = this.getWorkOrderOperationStepsGridConfig();
        this.upperToLowerMap = {};
        this.mtsnToHtmlMap = {};
        this.specificInstructionText = "";
        this.loadWorkOrder();
        this.setAttachment(0, this.userData.businessUnit);
    }

    getWorkOrderGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderGridColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        // let superContentReady = gridConfig.onContentReady;
        // gridConfig.onContentReady = (e) => {
        //     superContentReady(e);
        //     let select = this.upperGridData.filter(r => r.selected == true);
        //     let deselect = this.upperGridData.filter(r => r.selected != true);
        //     if (e.component.getSelectedRowsData().length != select) {
        //         e.component.selectRows(select);
        //         e.component.deselectRows(deselect);
        //     }
        // };
        gridConfig.onEditingStart = (e) => {
            if (e.data.updated == true) {
                e.cancel = true;
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentWorkOrder = e.data;
                this.loadWorkOrderStepOperations();
            }
        };
        return gridConfig;
    }

    getVariMessage(msg) {
        return this.vari[0][msg] ? this.vari[0][msg] : msg;
    }

    loadWorkOrder() {
        let params = {
            "routeCode":    this.routeCode.routeCode,
            "routeRev":     this.routeCode.routeRev,
            "routeNumber":  this.routeCode.routeNumber,
            "businessUnit": this.routeCode.businessUnit
        };
        return this.dataService.getOpenWorkOrdersForRoutingScreenMassUpdate(params).then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.workOrderList && data.workOrderList.length) {
                    this.upperGridData = data.workOrderList.map(row => {
                        row.selected = false;
                        row.updated = false;
                        return row;
                    }).sort((a, b) => a.workOrder < b.workOrder ? -1 : 1);
                    this.lowerGridData = [];
                    this.upperToLowerMap = {};
                    if (this.showWarningMessageFirst) {
                        this.messageDialogBoxService.show(this.getVariMessage("DO_YOU_WANT_TO_SEARCH_FOR_AND_UPDATE_ANY_RELATED_OPEN_WORK_ORDERS_TO_INCORPORATE_THIS_CHANGE"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resKey => {
                            if (resKey == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.timeout(() => {
                                    angular.element('#massUpdateWorkOrderRoutingScreen').modal('show');
                                }, 300);
                            }
                        });
                    } else {
                        angular.element('#massUpdateWorkOrderRoutingScreen').modal('show');
                    }
                }
            });
    }

    loadWorkOrderStepOperations() {
        if (this.upperToLowerMap[this.currentWorkOrder.workOrder]) {
            this.lowerGridData = this.upperToLowerMap[this.currentWorkOrder.workOrder];
        } else {
            let params = {
                "workOrder":         this.currentWorkOrder.workOrder,
                "routeRev":          this.currentWorkOrder.routeRev,
                "fromRoutingScreen": true,
                "businessUnit":      this.userData.businessUnit
            };
            this.dataService.getWoOpStepRelForWorkInstrcutionMassUpdate(params).then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.workOrderOperationStepList) {
                        this.lowerGridData = data.workOrderOperationStepList;
                        this.upperToLowerMap[this.currentWorkOrder.workOrder] = this.lowerGridData;
                        this.currentStepSn = null;
                        this.currentStep = {};
                    }
                    this.timeout(() => {
                        this.specificInstructionText = "";
                    }, 0);
                    this.setAttachment();
                });
        }
    }

    refreshDataGrids() {
        let dataGrid = getGridInstance(this.upperGridContainer);
        dataGrid.refresh();
        dataGrid = getGridInstance(this.lowerGridContainer);
        dataGrid.refresh();
    }

    getWorkOrderOperationStepsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderOperationStepsColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn = e.data.stepSn;
                this.currentStep = e.data;
                this.getSpecificInstructions();
            }
        };
        return gridConfig;
    }

    disableStepOrderNotes() {
        return !this.currentStep || Object.keys(this.currentStep).length == 0;
    }

    stepOrderNotes() {
        if (this.currentStepSn) {
            this.setStepOrderAttachment(this.currentStep.stepOrderAttachmentGrp, this.currentStep.businessUnit);
            let stepSn = this.currentStep.stepSn;
            let mtsn = this.currentStep.stepOrderMtsn;
            let businessUnit = this.currentStep.businessUnit;
            if (mtsn == 0 || !mtsn) {
                this.timeout(() => {
                    this.stepOrderNoteText = "";
                }, 0);
            } else if (this.mtsnToHtmlMap[mtsn]) {
                this.timeout(() => {
                    this.stepOrderNoteText = this.mtsnToHtmlMap[mtsn];
                }, 0);
            } else {
                let params = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": businessUnit
                };
                this.dataService.getMemo(params).then(result => result.data)
                    .then(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.mtsnToHtmlMap[mtsn] = data.memoHtml;
                            if (this.currentStepSn == stepSn) {
                                this.timeout(() => {
                                    this.stepOrderNoteText = data.memoHtml;
                                }, 0);
                            }
                        }
                    });
            }
            angular.element('#massUpdateWorkOrderRoutingScreenStepNotes').modal('show');
        }
    }

    getWorkOrderGridColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'selected',
            "caption":      lang.SELECTED,
            "dataType":     'boolean',
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'updated',
            "dataType":     'boolean',
            "caption":      lang.UPDATED,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'workOrder',
            "caption":      lang.WORK_ORDER,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'partNumber',
            "caption":      lang.PART_NUMBER,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'partRevision',
            "caption":      lang.PART_REVISION,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'orderQty',
            "caption":      lang.ORDER_QTY,
            "allowEditing": false
        }, {
            "alignment":          'center',
            "dataField":          'workOrderStatus',
            "caption":            lang.WO_STATUS,
            "allowEditing":       false,
            //This function will be reformed to a util in migration time
            "calculateCellValue": function (data) {
                switch (data.workOrderStatus) {
                    case "REL":
                        return lang.RELEASED;
                    case "WIP":
                        return lang.STARTED;
                    case "CMP":
                        return lang.COMPLETE;
                    case "CLS":
                        return lang.CANCELLED;
                    default:
                        return "";
                }
            },
        }, {
            "alignment":    'center',
            "dataField":    'project',
            "caption":      lang.PROJECT,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'jobdate',
            "caption":      lang.DATE_RELEASED,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'schCompleteDate',
            "caption":      lang.DATE_COMPLETE_SCHED,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'planner',
            "caption":      lang.PLANNER,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'customerId',
            "caption":      lang.CUSTOMER,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'templateRouteCodeUsed',
            "caption":      lang.ROUTING_TEMPLATE_USED,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'templateRouteRevUsed',
            "caption":      lang.ROUTE_TEMPLATE_REV,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'woRoutingTemplateRev',
            "caption":      lang.WO_TEMPLATE_REV,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'productGroup',
            "caption":      lang.PRODUCT_GROUP,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang.BUSINESS_UNIT,
            "allowEditing": false
        },
        ];
        return columns;
    }

    getWorkOrderOperationStepsColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang.STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang.STEP_ORDER_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderSub',
            "caption":   lang.SUB_STEP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang.OPERATION_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'operationStatus',
            "caption":      lang.OPERATION_STATUS,
            "cellTemplate": function (container, options) {
                container[0].innerText = options.data.operationStatus;
                if (options.data.operationStatus == 'W') {
                    container.addClass('tip-light-blue-background');
                } else if (options.data.operationStatus == 'S') {
                    container.addClass('tip-yellow-background');
                } else if (options.data.operationStatus == 'C') {
                    container.addClass('tip-green-background');
                }
            }
        },
        {
            "alignment": 'center',
            "dataField": 'launchExternalType',
            "caption":   lang.OPERATION_METHOD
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
            "dataField": 'qtyMfg',
            "caption":   lang.MFG_COMPLETION_QTY
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang.INSPECTION,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang.MANUFACTURING,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang.OSP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'opcodeRevision',
            "caption":   lang.OPERATION_CODE_REVISION,
        },
        {
            "alignment":          'center',
            "dataField":          'preventIfPriorInComplete',
            "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
            "calculateCellValue": function (data) {
                let cellvalue = (data.preventIfPriorInComplete == 'T' || data.preventIfPriorInComplete == true) ? true : false;
                return cellvalue;
            },
        },
        ];
        return columns;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    done() {
        if (this.applyOnce) {
            angular.element('#massUpdateWorkOrderRoutingScreen').modal('hide');
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    angular.element('#massUpdateWorkOrderRoutingScreen').modal('hide');
                }
            });
        }
    }

    selectAll() {
        this.upperGridData.forEach(row => {
            if (!row.updated) {
                row.selected = true;
            }
        });
    }

    unSelectAll() {
        this.upperGridData.forEach(row => {
            if (!row.updated) {
                row.selected = false;
            }
        });
    }

    applyUpdates() {
        let selectedRows = this.upperGridData.filter(row => row.selected == true);
        let params = {
            "workOrderList":   selectedRows,
            "routeCode":       this.routeCode,
            "businessUnit":    this.userData.businessUnit,
            "newRouteCodeRev": childScope.newRouteCodeRev
        };
        this.dataService.massUpdateRoutingForWorkOrder(params).then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach(row => {
                        row.updated = true;
                        row.selected = false;
                    });
                    this.applyOnce = true;
                }
            });
    }

    allowSelect() {
        return this.upperGridData && this.upperGridData.length;
    }

    allowUpdate() {
        return this.upperGridData && this.upperGridData.filter(row => row.selected == true).length;
    }

    getEditorConfigSpecIns() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.specificInstructionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigStepNotes() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.stepOrderNoteText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openMassUpdateWorkOrder(pageScope, routeCode, newRouteCodeRev, showWarningMessageFirst) {
    parentScope = pageScope;
    childScope.specificInstruction = {};
    childScope.routeCode = routeCode;
    childScope.newRouteCodeRev = newRouteCodeRev;
    childScope.showWarningMessageFirst = showWarningMessageFirst ? showWarningMessageFirst : false;
    childScope.initialize();
    childScope.refreshDataGrids();
}

export default MassUpdateWorkOrderController;
