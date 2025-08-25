// LINT_TAG A39563904C4E0A39FD877E2EEC693ABBACE7E3A33A2A3257C94BE91E2771F0A2
'use strict';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GRouteOperationStepsDetails } from "src/sm_client/app/common/dataservice/domain/gRouteOperationStepsDetails.model";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { SFEInstructionDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model';

import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@Component({
    selector: 'mass-update-route',
    templateUrl: './massUpdateRoute.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule
    ]
  })
export class MassUpdateRouteController implements AfterViewInit {

    angularDataService: any;
    userData: any;
    enums: Enums = new Enums();
    messageDialogBoxService: MessageDialogBoxService;
    upperGridContainer: string;
    lowerGridContainer: string;
    lowerGridData: GRouteOperationStepsDetails[];
    currentStep: GRouteOperationStepsDetails;
    currentStepSn: number | null;
    upperToLowerMap: any;
    vari: any;
    attachmentSettings: TipAttachmentSettings;
    instructionData: SFEInstructionDataResponseDTO;
    specificInstructionText: string | undefined;
    instructionToUpdate: string | undefined;
    upperGridData: upperDataObject[];
    routeCodeList: upperDataObject[];
    currentRouteCode: upperDataObject;
    applyOnce: boolean;
    specificInstruction: any;
    upperGridConfig: any;
    lowerGridConfig: any;
    mtsnToHtmlMap: any;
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
        this.upperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_CONTAINER;
        this.upperGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.lowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GENERIC_NAME;
        this.specificInstruction = {};
    }

    ngAfterViewInit(): void {
        this.lowerGridHelper = new GridHelper(this.angularDataService, this.lowerGridContainer, this.lowerGridGenericName,
            this.lowerGridComponent.getGridInstance());

        this.upperGridHelper = new GridHelper(this.angularDataService, this.upperGridContainer, this.upperGridGenericName,
                this.upperGridComponent.getGridInstance());
    };

    getSpecificInstructions( request, initializing) {
        let params : SFEInstructionDataRequestDTO = {};
        if (!request) {
            params = {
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
        } else {
            params = request;
            if (request.stepOrderSub != null && request.subStepOrder == null) {
                params.subStepOrder = request.stepOrderSub;
            }
        }

        this.angularDataService.getSFEInstructionData(request).then(result => result.data)
            .then(data => {
                if (data.message && data.messageType == 'ERROR') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.instructionConcatenated) {
                    this.instructionData = data;
                    this.setAttachment();
                    setTimeout(() => {
                        if (initializing) {
                            this.specificInstructionText = this.instructionData.instructionConcatenated.memoText;
                            this.instructionToUpdate = this.instructionData.instructionConcatenated.memoText;
                        } else {
                            let instruction = this.instructionData.instructionConcatenated.memoText;
                            instruction += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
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
        this.setAttachment();
    }

    getRouteCodeGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.upperGridContainer); 
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeGridColumns(this.vari[0]);
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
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
        setTimeout(()=>{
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
            this.angularDataService.getRouteOpStepRelForWorkInstrcutionMassUpdate(params).then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.routeOperationStepList) {
                        this.lowerGridData = data.routeOperationStepList;
                        this.upperToLowerMap[this.currentRouteCode.routeCode] = this.lowerGridData;
                        setTimeout(() => {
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
        let dataGrid = this.upperGridComponent.getGridInstance();
        dataGrid.refresh();
        dataGrid = this.lowerGridComponent.getGridInstance();
        dataGrid.refresh();
    }

    getRouteCodeOperationStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeOperationStepsColumns(this.vari[0]);
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn = e.data.stepOrder;
                this.currentStep = e.data;
                this.getSpecificInstructions(null, false);
            }
        };
        return gridConfig;
    }

    disableStepOrderNotes() {
        return !this.currentStep || Object.keys(this.currentStep).length == 0;
    }

    getRouteCodeGridColumns(lang) {
        let columns: TipGridColumn[] = [ {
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
        }
    ];
        return columns;
    }

    getRouteCodeOperationStepsColumns(lang) {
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
            showModal('#massUpdateRouteCodeWorkInstruction');
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    hideModal('#massUpdateRouteCodeWorkInstruction');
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
        this.angularDataService.massUpdateWorkInstructionForRouteCode(params).then(result => result.data)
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
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'specificInstructionText',
            "readOnly": true,
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        return editorConfig;
    }

    showFindForm(specificInstruction: any, routeCodeList: any) {
        this.specificInstruction = specificInstruction;
        this.routeCodeList = routeCodeList;
        showModal('#massUpdateRouteCodeWorkInstruction');
    }
}

// export function openMassUpdateRoute(pageScope, specificInstruction, routeCodeList) {
//     parentScope = pageScope;
//     chlidScope.specificInstruction = specificInstruction;
//     childScope.routeCodeList = routeCodeList;
//     childScope.initialize();
//     angular.element('#massUpdateRouteCodeWorkInstruction').modal('show');
//     childScope.refreshDataGrids();
// }

export type MassUpdateRouteEvent = [];

type upperDataObject = {
    routeCode?: string;
    originalRouteCode?: string;
    routingNumber?: number;
    description?: string;
    mrpRevision?: string;
    alternate?: string;
    hostOrganization?: string;
    orgRouteCode?: string;
    ncNumber?: string;
    routingType?: string;
    routingReleased?: boolean;
    businessUnit?: string;
    planNumber?: number;
    planRevision?: number;
    partNumber?: string;
    partRevision?: string;
    routeRev?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    mrpRouteRev?: string;
    updated?: boolean;
    selected?: boolean;
}
