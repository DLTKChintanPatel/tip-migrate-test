'use strict';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { WoOpStepResultDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultDTO.model";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { Enums, GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import {map} from "rxjs/operators";
import {
    MassUpdateWorkInstructionWorkOrderRequestDTO
} from "src/sm_client/app/common/dataservice/dto/massUpdateWorkInstructionWorkOrderRequestDTO.model";
import {
    GetWorkOrderOperationStepsForMassUpdateRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model";
import {SFEInstructionDataRequestDTO} from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import {DxHtmlEditorComponent} from "devextreme-angular";
import baseComponentController from "../../../baseComponent.controller";
import {Properties} from "devextreme/ui/html_editor";
import {
    FindFormTextAttachmentUtils
} from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.utils";
import { ChangeEventMassUpdateDTO } from '../../workInstruction.domain';

import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@Component({
    selector: 'mass-update-work-order',
    templateUrl: './massUpdateWorkOrder.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        TipAttachmentBarComponent
    ]
  })
export class MassUpdateWorkOrderController implements AfterViewInit {

    angularDataService: AngularDataService;
    userData: any;
    enums: Enums = new Enums();
    messageDialogBoxService: MessageDialogBoxService;
    vari: any;
    upperGridContainer: string;
    lowerGridContainer: string;
    specificInstruction: any;
    specificInstructionText: string;
    instructionData: any;
    instructionToUpdate: string;
    attachmentSettings: TipAttachmentSettings;
    stepOrderAttachmentSettings: TipAttachmentSettings;
    @ViewChild("specInstEditorContainer") specInstEditorComponent: DxHtmlEditorComponent;
    @ViewChild("stepOrderEditorContainer") stepOrderEditorComponent: DxHtmlEditorComponent;
    applyOnce: boolean;
    upperToLowerMap: any;
    stepOrderNoteText: string;
    mtsnToHtmlMap: any;
    workOrder: string;
    lowerGridData: WoOpStepResultDTO[];
    currentStep: WoOpStepResultDTO;
    currentStepSn: number | null;
    changeEventMassUpdateData: ChangeEventMassUpdateDTO;
    upperGridData: any;
    currentWorkOrder: GWorkOrders;
    upperGridConfig: any;
    lowerGridConfig: any;
    handleUpdatedWorkOrdersInMassUpdate: any;
    lowerGridHelper: GridHelper;
    upperGridHelper: GridHelper;
    upperGridGenericName: string;
    lowerGridGenericName: string;

    @ViewChild("upperGrid") upperGridComponent: GridComponent;
    @ViewChild("lowerGrid") lowerGridComponent: GridComponent;

    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.upperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER;
        this.upperGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.lowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.specificInstruction = {};
    }

    ngAfterViewInit(): void {
        this.lowerGridHelper = new GridHelper(this.angularDataService, this.lowerGridContainer, this.lowerGridGenericName,
            this.lowerGridComponent.getGridInstance());

        this.upperGridHelper = new GridHelper(this.angularDataService, this.upperGridContainer, this.upperGridGenericName,
                this.upperGridComponent.getGridInstance());
        this.prepareAttachmentSettings();
        this.setSpecInstEditorConfig();
        this.setStepOrderEditorConfig();
    };

    getSpecificInstructions(request, initializing) {
        let params : SFEInstructionDataRequestDTO = {};
        if (!request) {
            params = {
                "operationCode":  this.currentStep.operationCode,
                "partNumber":     this.currentWorkOrder.partNumber,
                "partRevision":   this.currentWorkOrder.partRevision,
                "workOrder":      this.currentStep.workOrder,
                "stepOrder":      this.currentStep.stepOrder,
                "planNumber":     this.currentStep.planNumber,
                "planRevision":   this.currentStep.planRevision,
                "subStepOrder":   this.currentStep.stepOrderSub,
                "opcodeRevision": this.currentStep.opcodeRevision ? this.currentStep.opcodeRevision : 0,
                "routeCode":      this.currentWorkOrder.templateRouteCodeUsed,
                "routeNumber":    this.currentWorkOrder.templateRouteNumberUsed,
                "businessUnit":   this.userData.businessUnit
            };
        } else {
            params = request;
            if (request.stepOrderSub != null && request.subStepOrder == null) {
                params.subStepOrder = request.stepOrderSub;
            }
        }

        this.angularDataService.getSFEInstructionData(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message && data.messageType == 'ERROR') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.instructionConcatenated) {
                    this.instructionData = data;
                    this.setAttachment();
                    setTimeout(() => {
                        if (this.changeEventMassUpdateData == null) {
                            if (initializing) {
                                this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
                                this.instructionToUpdate = this.instructionData.instructionConcatenated.memoText;
                            } else {
                                let instruction = this.instructionData.instructionConcatenated.memoText;
                                instruction += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
                                this.specificInstructionText = instruction + this.instructionToUpdate;
                            }
                        } else {
                            this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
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
                    setTimeout(() => {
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
        this.instructionToUpdate = "";
        if (!this.objectIsEmpty(this.specificInstruction)) {
            this.workOrder = this.specificInstruction.workOrder;
            this.getSpecificInstructions(this.specificInstruction, true);
        }
        this.loadWorkOrder();
        this.setAttachment();
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getWorkOrderGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.upperGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderGridColumns(this.vari[0]);
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superContentReady = gridConfig.onContentReady;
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
            let select = this.upperGridData.filter(r => r.selected == true);
            let deselect = this.upperGridData.filter(r => r.selected != true);
            if (e.component.getSelectedRowsData().length != select) {
                e.component.selectRows([select], false);
                e.component.deselectRows(deselect);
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
        let params : GetWorkOrderOperationStepsForMassUpdateRequestDTO = {};
        if (this.changeEventMassUpdateData) {
            params = {
                "businessUnit":             this.userData.businessUnit,
                "stepOrder":                this.changeEventMassUpdateData.woMaxStepOrder as unknown as string,
                "stepOrderSub":             this.changeEventMassUpdateData.woMaxStepOrderSub as unknown as string,
                "planNumber":               this.changeEventMassUpdateData.planNumber,
                "planRevision":             this.changeEventMassUpdateData.planRevision,
                "forChangeEventMassUpdate": this.changeEventMassUpdateData != null
            };
        } else {
            params = {
                "businessUnit":  this.userData.businessUnit,
                "stepOrder":     this.specificInstruction.stepOrder ? this.specificInstruction.stepOrder : '0',
                "stepOrderSub":  this.specificInstruction.stepOrderSub ? this.specificInstruction.stepOrderSub : '0',
                "operationCode": this.specificInstruction.operationCode,
            };
        }
        return this.angularDataService.getOpenWorkOrdersForWorkInstructionMassUpdate(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.workOrderList) {
                    this.upperGridData = [];
                    if (this.changeEventMassUpdateData) {
                        data.workOrderList.forEach(record => {
                            let row = record;
                            if (row.workOrder !== this.changeEventMassUpdateData.workOrder && (
                                (row.changeEventParentWorkOrder == null && row.planApprovalStatus == 'APPROVED') ||
                                (row.changeEventParentWorkOrder == this.changeEventMassUpdateData.workOrder))) {
                                row.selected = (row.changeEventParentWorkOrder == this.changeEventMassUpdateData.workOrder);
                                this.upperGridData.push(row);
                            }
                        });
                    } else {
                        data.workOrderList.forEach(record => {
                            if (record.workOrder !== this.workOrder) {
                                let row = record;
                                row.selected = false;
                                row.updated = false;
                                this.upperGridData.push(row);
                            }
                        });
                    }

                    this.upperGridData.sort((a, b) => a.workOrder < b.workOrder ? -1 : 1);
                    this.lowerGridData = [];
                    this.upperToLowerMap = {};
                }
            });
    }

    loadWorkOrderStepOperations() {
        if (this.upperToLowerMap[this.currentWorkOrder.workOrder]) {
            this.lowerGridData = this.upperToLowerMap[this.currentWorkOrder.workOrder];
        } else {
            let params : GetWorkOrderOperationStepsForMassUpdateRequestDTO= {
                "workOrder":                this.currentWorkOrder.workOrder,
                "stepOrder":                this.specificInstruction.stepOrder,
                "stepOrderSub":             this.specificInstruction.stepOrderSub,
                "auditTrailRevision":       this.currentWorkOrder.auditTrailRevision,
                "operationCode":            this.specificInstruction.operationCode,
                "businessUnit":             this.userData.businessUnit,
                "forChangeEventMassUpdate": this.changeEventMassUpdateData != null
            };
            this.angularDataService.getWoOpStepRelForWorkInstrcutionMassUpdate(params).pipe(map(response => response.body))
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.workOrderOperationStepList) {
                        this.lowerGridData = data.workOrderOperationStepList;
                        this.upperToLowerMap[this.currentWorkOrder.workOrder] = this.lowerGridData;
                        this.currentStepSn = null;
                        this.currentStep = {};
                    }
                    setTimeout(() => {
                        this.specificInstructionText = "";
                    }, 0);
                    this.setAttachment();
                });
        }
    }

    refreshDataGrids() {
        let dataGrid = this.upperGridComponent.getGridInstance();
        dataGrid.refresh();
        dataGrid = this.lowerGridComponent.getGridInstance();
        dataGrid.refresh();
    }

    getWorkOrderOperationStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderOperationStepsColumns(this.vari[0]);
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn = e.data.stepSn;
                this.currentStep = e.data;
                this.getSpecificInstructions(null, false);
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
            let mtsn: any = this.currentStep.stepOrderMtsn;
            let businessUnit = this.currentStep.businessUnit;
            if (mtsn == 0 || !mtsn) {
                setTimeout(() => {
                    this.stepOrderNoteText = "";
                }, 0);
            } else if (this.mtsnToHtmlMap[mtsn]) {
                setTimeout(() => {
                    this.stepOrderNoteText = this.mtsnToHtmlMap[mtsn];
                }, 0);
            } else {
                let params = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": businessUnit
                };
                this.angularDataService.getMemo(params).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.mtsnToHtmlMap[mtsn] = data.memoHtml;
                            if (this.currentStepSn == stepSn) {
                                setTimeout(() => {
                                    this.stepOrderNoteText = data.memoHtml;
                                }, 0);
                            }
                        }
                    });
            }
            showModal('#massUpdateWorkOrderWorkInstructionStepNotes');
        }
    }

    getWorkOrderGridColumns(lang) {
        let columns: TipGridColumn[]  = [ {
            "alignment":    'center',
            "dataField":    'selected',
            "caption":      lang.SELECTED,
            "dataType":     'boolean',
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'updated',
            "caption":      lang.UPDATED,
            "dataType":     'boolean',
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
        },
        // TFS-2506375: Removed WO_TEMPLATE_REV column from mass update grid per requirements. Field still exists in backend data but should not be displayed to users.
        // {
        //     "alignment":    'center',
        //     "dataField":    'woRoutingTemplateRev',
        //     "caption":      lang.WO_TEMPLATE_REV,
        //     "allowEditing": false
        // },
        {
            "alignment":    'center',
            "dataField":    'productGroup',
            "caption":      lang.PRODUCT_GROUP,
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang.BUSINESS_UNIT,
            "allowEditing": false
        }
    ];
        return columns;
    }

    getWorkOrderOperationStepsColumns(lang) {
        let columns: TipGridColumn[] = [ {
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
                let cellElement = $(container);
                cellElement[0].innerText = options.data.operationStatus;
                if (options.data.operationStatus == 'W') {
                    cellElement.addClass('tip-light-blue-background');
                } else if (options.data.operationStatus == 'S') {
                    cellElement.addClass('tip-yellow-background');
                } else if (options.data.operationStatus == 'C') {
                    cellElement.addClass('tip-green-background');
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
        }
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
        if (this.changeEventMassUpdateData) {
            let selectedRows: any = [];
            this.upperGridData.forEach(row => {
                if ((row.selected && row.changeEventParentWorkOrder != this.changeEventMassUpdateData.workOrder) ||
                    (!row.selected && row.changeEventParentWorkOrder == this.changeEventMassUpdateData.workOrder)) {
                    selectedRows.push(row);
                }
            });
            if (selectedRows.length > 0) {
                this.messageDialogBoxService.show(this.getVariMessage('CHANEG_EVENT_MASS_UPDATE_WARNING'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.applyUpdates(selectedRows);
                    } else {
                        hideModal('#massUpdateWorkOrderWorkInstruction');
                    }
                });
            } else {
                hideModal('#massUpdateWorkOrderWorkInstruction');
            }
        } else if (this.applyOnce) {
            hideModal('#massUpdateWorkOrderWorkInstruction');
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    hideModal('#massUpdateWorkOrderWorkInstruction');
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

    applyUpdates(changeEventMassUpdateRows?) {
        let params : MassUpdateWorkInstructionWorkOrderRequestDTO = {};
        let selectedRows: any = [];
        if (changeEventMassUpdateRows != null) {
            params = {
                "workOrderList":              changeEventMassUpdateRows,
                "businessUnit":               this.userData.businessUnit,
                "changeEventParentWorkOrder": this.changeEventMassUpdateData.workOrder,
            };
        } else {
            selectedRows = this.upperGridData.filter(row => row.selected == true);
            params = {
                "workOrderList":       selectedRows,
                "specificInstruction": this.specificInstruction,
                "businessUnit":        this.userData.businessUnit
            };
        }
        this.angularDataService.massUpdateWorkInstructionForWorkOrder(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach(row => {
                        row.updated = true;
                        row.selected = false;
                    });
                    this.applyOnce = true;
                    if (this.handleUpdatedWorkOrdersInMassUpdate) {
                        this.handleUpdatedWorkOrdersInMassUpdate({
                            "updatedWorkOrderList": data.updatedWorkOrderList
                        });
                    }
                    if (this.changeEventMassUpdateData) {
                        hideModal('#massUpdateWorkOrderWorkInstruction');
                    }
                }
            });
    }

    allowSelect() {
        return this.upperGridData && this.upperGridData.length;
    }

    allowUpdate() {
        return this.upperGridData && this.upperGridData.filter(row => row.selected == true).length;
    }

    prepareAttachmentSettings() {
        this.attachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.stepOrderAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        (this.currentStep && this.currentStep.businessUnit) ? this.currentStep.businessUnit : "",
            "attachmentGrp":       (this.currentStep && this.currentStep.stepOrderAttachmentGrp) ? this.currentStep.stepOrderAttachmentGrp: 0,
            "viewingDoc":          false,
        };
    }

    showFindForm(specificInstruction: any, changeEventMassUpdateData: ChangeEventMassUpdateDTO) {
        this.specificInstruction = specificInstruction;
        this.changeEventMassUpdateData = changeEventMassUpdateData;
        this.initialize();
        showModal('#massUpdateWorkOrderWorkInstruction');
        this.refreshDataGrids();
    }

    setSpecInstEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.specInstEditorComponent, editorConfig);
    }

    setStepOrderEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.stepOrderEditorComponent, editorConfig);
    }
}

// export function openMassUpdateWorkOrder(pageScope, specificInstruction) {
//     parentScope = pageScope;
//     childScope.changeEventMassUpdateData = pageScope.changeEventMassUpdateData;
//     childScope.specificInstruction = specificInstruction;
//     childScope.initialize();
//     angular.element('#massUpdateWorkOrderWorkInstruction').modal('show');
//     childScope.refreshDataGrids();
// }

