'use strict';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { Component, EventEmitter, Input, OnInit, Output, AfterViewInit, input, signal, computed, effect, viewChild, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    lang = input<any>();

    angularDataService: AngularDataService;
    userData: any;
    enums: Enums = new Enums();
    messageDialogBoxService: MessageDialogBoxService;

    // Constants (keep as is)
    upperGridContainer: string;
    lowerGridContainer: string;
    upperGridGenericName: string;
    lowerGridGenericName: string;

    // Phase 2: Property to Signal Conversion
    specificInstruction = signal<any>({});
    specificInstructionText = signal<string>("");
    instructionData = signal<any>(null);
    instructionToUpdate = signal<string>("");
    attachmentSettings = signal<TipAttachmentSettings | null>(null);
    stepOrderAttachmentSettings = signal<TipAttachmentSettings | null>(null);
    applyOnce = signal<boolean>(false);
    upperToLowerMap = signal<any>({});
    stepOrderNoteText = signal<string>("");
    mtsnToHtmlMap = signal<any>({});
    workOrder = signal<string>("");
    lowerGridData = signal<WoOpStepResultDTO[]>([]);
    currentStep = signal<WoOpStepResultDTO>({});
    currentStepSn = signal<number | null>(null);
    changeEventMassUpdateData = signal<ChangeEventMassUpdateDTO | null>(null);
    upperGridData = signal<any>([]);
    currentWorkOrder = signal<GWorkOrders | null>(null);
    upperGridConfig = signal<any>(null);
    lowerGridConfig = signal<any>(null);
    handleUpdatedWorkOrdersInMassUpdate = signal<any>(null);
    lowerGridHelper = signal<GridHelper | null>(null);
    upperGridHelper = signal<GridHelper | null>(null);

    // Phase 3: ViewChild to viewChild() signal migration
    specInstEditorComponent = viewChild<DxHtmlEditorComponent>("specInstEditorContainer");
    stepOrderEditorComponent = viewChild<DxHtmlEditorComponent>("stepOrderEditorContainer");
    upperGridComponent = viewChild<GridComponent>("upperGrid");
    lowerGridComponent = viewChild<GridComponent>("lowerGrid");

    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.upperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER;
        this.upperGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.lowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.specificInstruction.set({});
    }

    ngAfterViewInit(): void {
        const lowerGrid = this.lowerGridComponent();
        const upperGrid = this.upperGridComponent();

        if (lowerGrid) {
            this.lowerGridHelper.set(new GridHelper(this.angularDataService, this.lowerGridContainer, this.lowerGridGenericName,
                lowerGrid.getGridInstance()));
        }

        if (upperGrid) {
            this.upperGridHelper.set(new GridHelper(this.angularDataService, this.upperGridContainer, this.upperGridGenericName,
                    upperGrid.getGridInstance()));
        }
        this.prepareAttachmentSettings();
        this.setSpecInstEditorConfig();
        this.setStepOrderEditorConfig();
    };

    getSpecificInstructions(request, initializing) {
        const currentStep = this.currentStep();
        const currentWorkOrder = this.currentWorkOrder();
        let params : SFEInstructionDataRequestDTO = {};
        if (!request) {
            params = {
                "operationCode":  currentStep.operationCode,
                "partNumber":     currentWorkOrder?.partNumber,
                "partRevision":   currentWorkOrder?.partRevision,
                "workOrder":      currentStep.workOrder,
                "stepOrder":      currentStep.stepOrder,
                "planNumber":     currentStep.planNumber,
                "planRevision":   currentStep.planRevision,
                "subStepOrder":   currentStep.stepOrderSub,
                "opcodeRevision": currentStep.opcodeRevision ? currentStep.opcodeRevision : 0,
                "routeCode":      currentWorkOrder?.templateRouteCodeUsed,
                "routeNumber":    currentWorkOrder?.templateRouteNumberUsed,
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
                    this.instructionData.set(data);
                    this.setAttachment();
                    setTimeout(() => {
                        if (this.changeEventMassUpdateData() == null) {
                            if (initializing) {
                                this.specificInstructionText.set(data.instructionConcatenated.memoText);
                                this.instructionToUpdate.set(data.instructionConcatenated.memoText);
                            } else {
                                let instruction = data.instructionConcatenated.memoText;
                                instruction += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
                                this.specificInstructionText.set(instruction + this.instructionToUpdate());
                            }
                        } else {
                            this.specificInstructionText.set(data.instructionConcatenated.memoText);
                        }
                    }, 0);
                    const settings = this.attachmentSettings();
                    settings.attachmentGrp = 0;
                    settings.businessUnit = this.userData.businessUnit;
                    settings.attachmentGrpList = data.instructionConcatenated.attatchmentGrp;
                    if (data.nonViewableAttachments && data.nonViewableAttachments.length) {
                        data.nonViewableAttachments.forEach(grp => {
                            settings.attachmentGrpList.push(grp);
                        });
                    }
                    this.attachmentSettings.set(settings);
                } else {
                    this.setAttachment();
                    setTimeout(() => {
                        this.specificInstructionText.set(this.instructionToUpdate());
                    }, 0);
                }
            });
    }

    setAttachment() {
        this.attachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
    }

    setStepOrderAttachment(grp, businessUnit) {
        this.stepOrderAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        businessUnit,
            "attachmentGrp":       grp,
            "viewingDoc":          false,
        });
    }

    initialize() {
        this.upperGridData.set([]);
        this.applyOnce.set(false);
        this.upperGridConfig.set(this.getWorkOrderGridConfig());
        this.lowerGridData.set([]);
        this.lowerGridConfig.set(this.getWorkOrderOperationStepsGridConfig());
        this.upperToLowerMap.set({});
        this.mtsnToHtmlMap.set({});
        this.specificInstructionText.set("");
        this.instructionToUpdate.set("");
        const specInst = this.specificInstruction();
        if (!this.objectIsEmpty(specInst)) {
            this.workOrder.set(specInst.workOrder);
            this.getSpecificInstructions(specInst, true);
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
        gridConfig.columns = this.getWorkOrderGridColumns(this.lang());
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
            let select = this.upperGridData().filter(r => r.selected == true);
            let deselect = this.upperGridData().filter(r => r.selected != true);
            if (e.component.getSelectedRowsData().length != select) {
                e.component.selectRows([select], false);
                e.component.deselectRows(deselect);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentWorkOrder.set(e.data);
                this.loadWorkOrderStepOperations();
            }
        };
        return gridConfig;
    }

    getVariMessage(msg) {
        return this.lang()[msg] ? this.lang()[msg] : msg;
    }

    loadWorkOrder() {
        const changeEventData = this.changeEventMassUpdateData();
        const specificInst = this.specificInstruction();
        const currentWorkOrder = this.workOrder();

        let params : GetWorkOrderOperationStepsForMassUpdateRequestDTO = {};
        if (changeEventData) {
            params = {
                "businessUnit":             this.userData.businessUnit,
                "stepOrder":                changeEventData.woMaxStepOrder as unknown as string,
                "stepOrderSub":             changeEventData.woMaxStepOrderSub as unknown as string,
                "planNumber":               changeEventData.planNumber,
                "planRevision":             changeEventData.planRevision,
                "forChangeEventMassUpdate": changeEventData != null
            };
        } else {
            params = {
                "businessUnit":  this.userData.businessUnit,
                "stepOrder":     specificInst.stepOrder ? specificInst.stepOrder : '0',
                "stepOrderSub":  specificInst.stepOrderSub ? specificInst.stepOrderSub : '0',
                "operationCode": specificInst.operationCode,
            };
        }
        return this.angularDataService.getOpenWorkOrdersForWorkInstructionMassUpdate(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.workOrderList) {
                    const tempUpperGridData: any[] = [];
                    if (changeEventData) {
                        data.workOrderList.forEach(record => {
                            let row = record;
                            if (row.workOrder !== changeEventData.workOrder && (
                                (row.changeEventParentWorkOrder == null && row.planApprovalStatus == 'APPROVED') ||
                                (row.changeEventParentWorkOrder == changeEventData.workOrder))) {
                                row.selected = (row.changeEventParentWorkOrder == changeEventData.workOrder);
                                tempUpperGridData.push(row);
                            }
                        });
                    } else {
                        data.workOrderList.forEach(record => {
                            if (record.workOrder !== currentWorkOrder) {
                                let row = record;
                                row.selected = false;
                                row.updated = false;
                                tempUpperGridData.push(row);
                            }
                        });
                    }

                    tempUpperGridData.sort((a, b) => a.workOrder < b.workOrder ? -1 : 1);
                    this.upperGridData.set(tempUpperGridData);
                    this.lowerGridData.set([]);
                    this.upperToLowerMap.set({});
                }
            });
    }

    loadWorkOrderStepOperations() {
        const upperToLower = this.upperToLowerMap();
        const currentWo = this.currentWorkOrder();
        const specificInst = this.specificInstruction();
        const changeEventData = this.changeEventMassUpdateData();

        if (currentWo && upperToLower[currentWo.workOrder]) {
            this.lowerGridData.set(upperToLower[currentWo.workOrder]);
        } else if (currentWo) {
            let params : GetWorkOrderOperationStepsForMassUpdateRequestDTO= {
                "workOrder":                currentWo.workOrder,
                "stepOrder":                specificInst.stepOrder,
                "stepOrderSub":             specificInst.stepOrderSub,
                "auditTrailRevision":       currentWo.auditTrailRevision,
                "operationCode":            specificInst.operationCode,
                "businessUnit":             this.userData.businessUnit,
                "forChangeEventMassUpdate": changeEventData != null
            };
            this.angularDataService.getWoOpStepRelForWorkInstrcutionMassUpdate(params).pipe(map(response => response.body))
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.workOrderOperationStepList) {
                        this.lowerGridData.set(data.workOrderOperationStepList);
                        this.upperToLowerMap.update(map => {
                            if (currentWo) {
                                map[currentWo.workOrder] = data.workOrderOperationStepList;
                            }
                            return map;
                        });
                        this.currentStepSn.set(null);
                        this.currentStep.set({});
                    }
                    setTimeout(() => {
                        this.specificInstructionText.set("");
                    }, 0);
                    this.setAttachment();
                });
        }
    }

    refreshDataGrids() {
        const upperGrid = this.upperGridComponent();
        const lowerGrid = this.lowerGridComponent();
        if (upperGrid) {
            upperGrid.getGridInstance().refresh();
        }
        if (lowerGrid) {
            lowerGrid.getGridInstance().refresh();
        }
    }

    getWorkOrderOperationStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderOperationStepsColumns(this.lang());
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn.set(e.data.stepSn);
                this.currentStep.set(e.data);
                this.getSpecificInstructions(null, false);
            }
        };
        return gridConfig;
    }

    disableStepOrderNotes() {
        const currentStep = this.currentStep();
        return !currentStep || Object.keys(currentStep).length == 0;
    }

    stepOrderNotes() {
        const currentSn = this.currentStepSn();
        const currentStep = this.currentStep();
        const mtsnMap = this.mtsnToHtmlMap();

        if (currentSn) {
            this.setStepOrderAttachment(currentStep.stepOrderAttachmentGrp, currentStep.businessUnit);
            let stepSn = currentStep.stepSn;
            let mtsn: any = currentStep.stepOrderMtsn;
            let businessUnit = currentStep.businessUnit;
            if (mtsn == 0 || !mtsn) {
                setTimeout(() => {
                    this.stepOrderNoteText.set("");
                }, 0);
            } else if (mtsnMap[mtsn]) {
                setTimeout(() => {
                    this.stepOrderNoteText.set(mtsnMap[mtsn]);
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
                            this.mtsnToHtmlMap.update(map => {
                                map[mtsn] = data.memoHtml;
                                return map;
                            });
                            if (this.currentStepSn() == stepSn) {
                                setTimeout(() => {
                                    this.stepOrderNoteText.set(data.memoHtml);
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
        const changeEventData = this.changeEventMassUpdateData();
        const upperGrid = this.upperGridData();
        const appliedOnce = this.applyOnce();

        if (changeEventData) {
            let selectedRows: any = [];
            upperGrid.forEach(row => {
                if ((row.selected && row.changeEventParentWorkOrder != changeEventData.workOrder) ||
                    (!row.selected && row.changeEventParentWorkOrder == changeEventData.workOrder)) {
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
        } else if (appliedOnce) {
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
        this.upperGridData.update(data => {
            data.forEach(row => {
                if (!row.updated) {
                    row.selected = true;
                }
            });
            return data;
        });
    }

    unSelectAll() {
        this.upperGridData.update(data => {
            data.forEach(row => {
                if (!row.updated) {
                    row.selected = false;
                }
            });
            return data;
        });
    }

    applyUpdates(changeEventMassUpdateRows?) {
        const changeEventData = this.changeEventMassUpdateData();
        const upperGrid = this.upperGridData();
        const specificInst = this.specificInstruction();
        const handleUpdated = this.handleUpdatedWorkOrdersInMassUpdate();

        let params : MassUpdateWorkInstructionWorkOrderRequestDTO = {};
        let selectedRows: any = [];
        if (changeEventMassUpdateRows != null) {
            params = {
                "workOrderList":              changeEventMassUpdateRows,
                "businessUnit":               this.userData.businessUnit,
                "changeEventParentWorkOrder": changeEventData?.workOrder,
            };
        } else {
            selectedRows = upperGrid.filter(row => row.selected == true);
            params = {
                "workOrderList":       selectedRows,
                "specificInstruction": specificInst,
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
                    this.applyOnce.set(true);
                    if (handleUpdated) {
                        handleUpdated({
                            "updatedWorkOrderList": data.updatedWorkOrderList
                        });
                    }
                    if (changeEventData) {
                        hideModal('#massUpdateWorkOrderWorkInstruction');
                    }
                }
            });
    }

    allowSelect() {
        const upperGrid = this.upperGridData();
        return upperGrid && upperGrid.length;
    }

    allowUpdate() {
        const upperGrid = this.upperGridData();
        return upperGrid && upperGrid.filter(row => row.selected == true).length;
    }

    prepareAttachmentSettings() {
        const currentStep = this.currentStep();

        this.attachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.stepOrderAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        (currentStep && currentStep.businessUnit) ? currentStep.businessUnit : "",
            "attachmentGrp":       (currentStep && currentStep.stepOrderAttachmentGrp) ? currentStep.stepOrderAttachmentGrp: 0,
            "viewingDoc":          false,
        });
    }

    showFindForm(specificInstruction: any, changeEventMassUpdateData: ChangeEventMassUpdateDTO) {
        this.specificInstruction.set(specificInstruction);
        this.changeEventMassUpdateData.set(changeEventMassUpdateData);
        this.initialize();
        showModal('#massUpdateWorkOrderWorkInstruction');
        this.refreshDataGrids();
    }

    setSpecInstEditorConfig() {
        const specInstEditor = this.specInstEditorComponent();
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(specInstEditor, editorConfig);
    }

    setStepOrderEditorConfig() {
        const stepOrderEditor = this.stepOrderEditorComponent();
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(stepOrderEditor, editorConfig);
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

