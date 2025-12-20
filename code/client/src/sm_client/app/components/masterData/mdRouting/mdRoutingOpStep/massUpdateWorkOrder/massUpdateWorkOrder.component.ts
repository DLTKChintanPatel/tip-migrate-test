'use strict';
import { Component, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../../../../services/navigation.service';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../../../../utils/dxUtils/dxHtmlUtils";
import { hideModal, showModal } from "../../../../../utils/htmlComponentUtils";
import { Enums } from "src/sm_client/app/components/common/enums-angular";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

let childScope = {};
let parentScope = {};
@Component({
    selector: 'sfe-routing-mass-update-work-order',
    templateUrl: './massUpdateWorkOrder.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        ValidateNumber
    ]
})
export class MassUpdateWorkOrderComponent implements OnInit{
    angularDataService: AngularDataService;
    userData: any;
    vari: any;
    messageDialogBoxService: any;
    tipSharedService: TipSharedService;
    upperGridContainer: string;
    lowerGridContainer: string;
    specificInstruction: any;
    routeCode: any;
    showWarningMessageFirst: boolean;
    currentStep: any;
    currentWorkOrder: any;
    instructionData: SFEInstructionDataResponseDTO ;
    enums: Enums;
    specificInstructionText: string ;
    attachmentSettings: any;
    stepOrderAttachmentSettings: any;
    upperGridData: any[];
    applyOnce: boolean;
    upperGridConfig: TipGridConfig<any>;
    lowerGridData: any[];
    lowerGridConfig: TipGridConfig<any>;
    upperToLowerMap: {};
    mtsnToHtmlMap: {};
    currentStepSn: any;
    @ViewChild('upperGridComponent') upperGridComponent: GridComponent;
    @ViewChild('lowerGridComponent') lowerGridComponent: GridComponent;
    @ViewChild('specificInstructionMassUpdateWorkOrderContainer') specificInstructionMassUpdateWorkOrderContainer: DxHtmlEditorComponent;
    @ViewChild('notesMassUpdateWorkOrderContainer') notesMassUpdateWorkOrderContainer: DxHtmlEditorComponent;
    stepOrderNoteText: string;
    newRouteCodeRev: any;

    constructor(navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService){
           this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.enums = new Enums();
        this.upperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        childScope = this;
        this.specificInstruction = {};
        this.routeCode = {};
        this.showWarningMessageFirst = false;
    }

    ngOnInit(): void {
    }

    ngAfterViewInit(): void {
      
        this.setSpecificInstructionMassUpdateWorkOrderConfig();
        this.setNotesMassUpdateWorkOrderConfig();
    }

    setSpecificInstructionMassUpdateWorkOrderConfig(){
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.specificInstructionMassUpdateWorkOrderContainer, editorConfig);
    }
    
    setNotesMassUpdateWorkOrderConfig(){
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.notesMassUpdateWorkOrderContainer, editorConfig);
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

        this.angularDataService.getSFEInstructionData(request).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message && data.messageType == 'ERROR') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.instructionConcatenated) {
                    this.instructionData = data;
                    this.setAttachment();
                    this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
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
                    this.specificInstructionText = "";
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
        this.setAttachment();
    }

    getWorkOrderGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.upperGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getWorkOrderGridColumns(this.vari[0]);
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
            "auditTrailRevision":     this.routeCode.auditTrailRevision,
            "routeNumber":  this.routeCode.routeNumber,
            "businessUnit": this.routeCode.businessUnit
        };
        return this.angularDataService.getOpenWorkOrdersForRoutingScreenMassUpdate(params).pipe(map(response => response.body))
            .subscribe(data => {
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
                              showModal("#massUpdateWorkOrderRoutingScreen");
                            }
                        });
                    } else {
                        showModal("#massUpdateWorkOrderRoutingScreen");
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
                "auditTrailRevision":          this.currentWorkOrder.auditTrailRevision,
                "fromRoutingScreen": true,
                "businessUnit":      this.userData.businessUnit
            };
            //marker
            this.angularDataService.getWoOpStepRelForWorkInstrcutionMassUpdate(params).pipe(map(response => response.body)).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.workOrderOperationStepList) {
                        this.lowerGridData = data.workOrderOperationStepList;
                        this.upperToLowerMap[this.currentWorkOrder.workOrder] = this.lowerGridData;
                        this.currentStepSn = null;
                        this.currentStep = {};
                    }
                    this.specificInstructionText = "";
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
                this.stepOrderNoteText = "";
            } else if (this.mtsnToHtmlMap[mtsn]) {
                this.stepOrderNoteText = this.mtsnToHtmlMap[mtsn];
            } else {
                let params = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": businessUnit
                };
                //marker3
                this.angularDataService.getMemo(params).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.mtsnToHtmlMap[mtsn] = data.memoHtml;
                            if (this.currentStepSn == stepSn) {
                               this.stepOrderNoteText = data.memoHtml;
                            }
                        }
                    });
            }
            showModal("#massUpdateWorkOrderRoutingScreenStepNotes");
        }
    }

    getWorkOrderGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment":    'center',
            "dataField":    'selected',
            "caption":      lang["SELECTED"],
            "dataType":     'boolean',
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'updated',
            "dataType":     'boolean',
            "caption":      lang["UPDATED"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'workOrder',
            "caption":      lang["WORK_ORDER"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'partNumber',
            "caption":      lang["PART_NUMBER"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'partRevision',
            "caption":      lang["PART_REVISION"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'orderQty',
            "caption":      lang["ORDER_QTY"],
            "allowEditing": false
        }, {
            "alignment":          'center',
            "dataField":          'workOrderStatus',
            "caption":            lang["WO_STATUS"],
            "allowEditing":       false,
            //This function will be reformed to a util in migration time
            "calculateCellValue": function (data) {
                switch (data.workOrderStatus) {
                    case "REL":
                        return lang["RELEASED"];
                    case "WIP":
                        return lang["STARTED"];
                    case "CMP":
                        return lang["COMPLETE"];
                    case "CLS":
                        return lang["CANCELLED"];
                    default:
                        return "";
                }
            },
        }, {
            "alignment":    'center',
            "dataField":    'project',
            "caption":      lang["PROJECT"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'jobdate',
            "caption":      lang["DATE_RELEASED"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'schCompleteDate',
            "caption":      lang["DATE_COMPLETE_SCHED"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'planner',
            "caption":      lang["PLANNER"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'customerId',
            "caption":      lang["CUSTOMER"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'templateRouteCodeUsed',
            "caption":      lang["TEMPLATE_ROUTE_CODE_USED"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'templateRouteRevUsed',
            "caption":      lang["ROUTE_TEMPLATE_REV"],
            "allowEditing": false
        },
        // TFS-2506375: Removed WO_TEMPLATE_REV column from mass update grid per requirements. Field still exists in backend data but should not be displayed to users.
        // {
        //     "alignment":    'center',
        //     "dataField":    'woRoutingTemplateRev',
        //     "caption":      lang["WO_TEMPLATE_REV"],
        //     "allowEditing": false
        // },
        {
            "alignment":    'center',
            "dataField":    'productGroup',
            "caption":      lang["PRODUCT_GROUP"],
            "allowEditing": false
        }, {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang["BUSINESS_UNIT"],
            "allowEditing": false
        }
    ];
        return columns;
    }

    getWorkOrderOperationStepsColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang["STEP_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang["STEP_ORDER_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderSub',
            "caption":   lang["SUB_STEP_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang["OPERATION_CODE"]
        },
        {
            "alignment":    'center',
            "dataField":    'operationStatus',
            "caption":      lang["OPERATION_STATUS"],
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
            "caption":   lang["OPERATION_METHOD"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyAccepted',
            "caption":   lang["ACCEPTED_QTY"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyScrap',
            "caption":   lang["SCRAPPED_QTY"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyNcr',
            "caption":   lang["NCR_QTY"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyMfg',
            "caption":   lang["MFG_COMPLETION_QTY"]
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang["INSPECTION"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang["MANUFACTURING"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang["OSP"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'opcodeRevision',
            "caption":   lang["OPERATION_CODE_REVISION"],
        },
        {
            "alignment":          'center',
            "dataField":          'preventIfPriorInComplete',
            "caption":            lang["PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE"],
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
        if (this.applyOnce) {
            hideModal("#massUpdateWorkOrderRoutingScreen");
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    hideModal("#massUpdateWorkOrderRoutingScreen");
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
            "newRouteCodeRev": this.newRouteCodeRev
        };
        //marker3
        this.angularDataService.massUpdateRoutingForWorkOrder(params).pipe(map(response => response.body))
            .subscribe(data => {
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

    openMassUpdateWorkOrder(pageScope?, routeCode?, newRouteCodeRev?, showWarningMessageFirst?) {
        parentScope = pageScope;
        this.specificInstruction = {};
        this.routeCode = routeCode;
        this.newRouteCodeRev = newRouteCodeRev;
        this.showWarningMessageFirst = showWarningMessageFirst ? showWarningMessageFirst : false;
        this.initialize();
        this.refreshDataGrids();
    }
   
}

export function openMassUpdateWorkOrder(pageScope, routeCode, newRouteCodeRev, showWarningMessageFirst) {
    parentScope = pageScope;
    this.specificInstruction = {};
    this.routeCode = routeCode;
    this.newRouteCodeRev = newRouteCodeRev;
    this.showWarningMessageFirst = showWarningMessageFirst ? showWarningMessageFirst : false;
    this.initialize();
    this.refreshDataGrids();
}

