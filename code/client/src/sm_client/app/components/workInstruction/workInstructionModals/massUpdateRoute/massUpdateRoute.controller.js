// LINT_TAG A39563904C4E0A39FD877E2EEC693ABBACE7E3A33A2A3257C94BE91E2771F0A2
'use strict';
import Enums from "../../../common/enums";
import GridController, { getGridInstance } from '../../../grid/grid.controller';
import { getDefaultHtmlEditorConfig } from '../../../components.controller';
let childScope = {};
let parentScope = {};
class MassUpdateRouteController {
    constructor($stateParams, $state, $timeout, $scope, dataService, messageDialogBoxService) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        this.enums = new Enums();
        this.messageDialogBoxService = messageDialogBoxService;
        this.upperGridContainer = this.enums.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridContainer = this.enums.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        childScope = this;
        this.specificInstruction = {};
    }

    getSpecificInstructions( request, initializing) {
        if (!request) {
            request = {
                "operationCode":  this.currentStep.operationCode,
                "partNumber":     this.currentRouteCode.partNumber,
                "partRevision":   this.currentRouteCode.partRevision,
                "workOrder":      this.currentStep.workOrder,
                "stepOrder":      this.currentStep.stepOrder,
                "subStepOrder":   this.currentStep.stepOrderSub,
                "opcodeRevision": this.currentStep.opcodeRevision ? this.currentStep.opcodeRevision : 0,
                "routeCode":      this.currentRouteCode.routeCode,
                "routeNumber":    this.currentRouteCode.routeNumber,
                "businessUnit":   this.userData.businessUnit
            };
        }

        this.dataService.getSFEInstructionData(request).then(result => result.data)
            .then(data => {
                if (data.message && data.messageType == 'ERROR') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.instructionConcatenated) {
                    this.instructionData = data;
                    this.setAttachment();
                    this.timeout(() => {
                        if (initializing) {
                            this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
                            this.instructionToUpdate = this.instructionData.instructionConcatenated.memoText;
                        } else {
                            let instruction = this.instructionData.instructionConcatenated.memoText;
                            instruction += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>";
                            this.specificInstructionText = instruction + this.instructionToUpdate;
                        }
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
                        this.specificInstructionText = this.instructionToUpdate;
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

    initialize() {
        this.upperGridData = [];
        this.applyOnce = false;
        this.upperGridConfig = this.getRouteCodeGridConfig();
        this.lowerGridData = [];
        this.lowerGridConfig = this.getRouteCodeOperationStepsGridConfig();
        this.upperToLowerMap = {};
        this.mtsnToHtmlMap = {};
        this.specificInstructionText = "";
        this.instructionToUpdate = "";
        this.getSpecificInstructions(this.specificInstruction, true);
        this.loadRouteCode();
        this.setAttachment(0, this.userData.businessUnit);
    }

    getRouteCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeGridColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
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
                this.currentRouteCode = e.data;
                this.loadRouteCodeStepOperations();
            }
        };
        return gridConfig;
    }

    getVariMessage(msg) {
        return this.vari[0][msg] ? this.vari[0][msg] : msg;
    }

    loadRouteCode() {
        this.timeout(()=>{
            this.upperGridData = this.routeCodeList.map(row => {
                row.selected = false;
                row.updated = false;
                return row;
            });
            this.lowerGridData = [];
            this.upperToLowerMap = {};
        }, 0);
    }

    loadRouteCodeStepOperations() {
        if (this.upperToLowerMap[this.currentRouteCode.routeCode]) {
            this.lowerGridData = this.upperToLowerMap[this.currentRouteCode.routeCode];
        } else {
            let params = {
                "routeCode":         this.currentRouteCode.routeCode,
                "routeRev":          this.currentRouteCode.routeRev,
                "routeNumber":       this.currentRouteCode.routeNumber,
                "routingSequenceId": this.currentRouteCode.routingSequenceId,
                "planNumber":        this.currentRouteCode.planNumber,
                "planRevision":      this.currentRouteCode.planRevision,
                "businessUnit":      this.currentRouteCode.businessUnit ? this.currentRouteCode.businessUnit : this.userData.businessUnit
            };
            this.dataService.getRouteOpStepRelForWorkInstrcutionMassUpdate(params).then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.routeOperationStepList) {
                        this.lowerGridData = data.routeOperationStepList;
                        this.upperToLowerMap[this.currentRouteCode.routeCode] = this.lowerGridData;
                        this.timeout(() => {
                            this.specificInstructionText = "";
                        }, 0);
                        this.setAttachment();
                        this.currentStepSn = null;
                        this.currentStep = {};
                    }
                });
        }
    }

    refreshDataGrids() {
        let dataGrid = getGridInstance(this.upperGridContainer);
        dataGrid.refresh();
        dataGrid = getGridInstance(this.lowerGridContainer);
        dataGrid.refresh();
    }

    getRouteCodeOperationStepsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeOperationStepsColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn = e.data.stepOrder;
                this.currentStep = e.data;
                this.getSpecificInstructions();
            }
        };
        return gridConfig;
    }

    disableStepOrderNotes() {
        return !this.currentStep || Object.keys(this.currentStep).length == 0;
    }

    getRouteCodeGridColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'selected',
            "caption":      lang.SELECTED,
            "dataType":     'boolean',
            "allowEditing": true
        }, {
            "alignment":    'center',
            "dataType":     'boolean',
            "dataField":    'updated',
            "caption":      lang.UPDATED,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeCode',
            "caption":      lang.ROUTE_CODE
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeNumber',
            "caption":      lang.ROUTE_NUMBER
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeRev',
            "caption":      lang.ROUTING_REVISION
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeDesc',
            "caption":      lang.DESCRIPTION
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'mrpRouteRev',
            "caption":      lang.MPR_REVISION
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'alternate',
            "caption":      lang.ALTERNATE
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'hostOrganization',
            "caption":      lang.HOST_ORG
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'businessUnit',
            "caption":      lang.BUSINESS_UNIT
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeType',
            "caption":      lang.ROUTING_TYPE
        }, {
            "alignment":          'center',
            "allowEditing":       false,
            "dataField":          'routeReleased',
            "caption":            lang.ROUTING_RELEASED,
            "calculateCellValue": function (data) {
                let cellvalue = (data.routeReleased == 'T' || data.routeReleased == true) ? true : false;
                return cellvalue;
            },
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routingSequenceId',
            "caption":      lang.ROUTE_SEQ_ID
        },
        ];
        return columns;
    }

    getRouteCodeOperationStepsColumns(lang) {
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
            "alignment": 'center',
            "dataField": 'operationDesc',
            "caption":   lang.OPERATION_CODE_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'launchExternalType',
            "caption":   lang.OPERATION_METHOD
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
            "dataField":          'reworkStep',
            "caption":            lang.REWORK_STEP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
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
            angular.element('#massUpdateRouteCodeWorkInstruction').modal('hide');
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    angular.element('#massUpdateRouteCodeWorkInstruction').modal('hide');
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
            "routeCodeList":       selectedRows,
            "specificInstruction": this.specificInstruction,
            "businessUnit":        this.userData.businessUnit
        };
        this.dataService.massUpdateWorkInstructionForRouteCode(params).then(result => result.data)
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

    getEditorConfig() {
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
}

export function openMassUpdateRoute(pageScope, specificInstruction, routeCodeList) {
    parentScope = pageScope;
    childScope.specificInstruction = specificInstruction;
    childScope.routeCodeList = routeCodeList;
    childScope.initialize();
    angular.element('#massUpdateRouteCodeWorkInstruction').modal('show');
    childScope.refreshDataGrids();
}

export default MassUpdateRouteController;
