'use strict';
import { Component, EventEmitter, Input, OnInit, Output, AfterViewInit, input, signal, computed, effect, viewChild, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule
    ]
  })
export class MassUpdateRouteController implements AfterViewInit {
    lang = input<any>();

    angularDataService: any;
    userData: any;
    enums: Enums = new Enums();
    messageDialogBoxService: MessageDialogBoxService;

    // Constants (keep as is)
    upperGridContainer: string;
    lowerGridContainer: string;
    upperGridGenericName: string;
    lowerGridGenericName: string;

    // Phase 2: Property to Signal Conversion
    lowerGridData = signal<GRouteOperationStepsDetails[]>([]);
    currentStep = signal<GRouteOperationStepsDetails>({});
    currentStepSn = signal<number | null>(null);
    upperToLowerMap = signal<any>({});
    attachmentSettings = signal<TipAttachmentSettings | null>(null);
    instructionData = signal<SFEInstructionDataResponseDTO | null>(null);
    specificInstructionText = signal<string | undefined>("");
    instructionToUpdate = signal<string | undefined>("");
    upperGridData = signal<upperDataObject[]>([]);
    routeCodeList = signal<upperDataObject[]>([]);
    currentRouteCode = signal<upperDataObject | null>(null);
    applyOnce = signal<boolean>(false);
    specificInstruction = signal<any>({});
    upperGridConfig = signal<any>(null);
    lowerGridConfig = signal<any>(null);
    mtsnToHtmlMap = signal<any>({});
    lowerGridHelper = signal<GridHelper | null>(null);
    upperGridHelper = signal<GridHelper | null>(null);

    // Phase 3: ViewChild to viewChild() signal migration
    upperGridComponent = viewChild<GridComponent>("upperGrid");
    lowerGridComponent = viewChild<GridComponent>("lowerGrid");

    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.upperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_CONTAINER;
        this.upperGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_GENERIC_NAME;
        this.lowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER;
        this.lowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GENERIC_NAME;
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
    };

    getSpecificInstructions( request, initializing) {
        const currentStep = this.currentStep();
        const currentRouteCode = this.currentRouteCode();
        let params : SFEInstructionDataRequestDTO = {};
        if (!request) {
            params = {
                "operationCode":  currentStep.operationCode,
                "partNumber":     currentRouteCode?.partNumber,
                "partRevision":   currentRouteCode?.partRevision,
                "workOrder":      currentStep.workOrder,
                "stepOrder":      currentStep.stepOrder,
                "subStepOrder":   currentStep.stepOrderSub,
                "opcodeRevision": currentStep.opcodeRevision ? currentStep.opcodeRevision : 0,
                "routeCode":      currentRouteCode?.routeCode,
                "routeNumber":    currentRouteCode?.routeNumber,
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
                    this.instructionData.set(data);
                    this.setAttachment();
                    setTimeout(() => {
                        const instructionData = this.instructionData();
                        if (initializing) {
                            this.specificInstructionText.set(instructionData.instructionConcatenated.memoText);
                            this.instructionToUpdate.set(instructionData.instructionConcatenated.memoText);
                        } else {
                            let instruction = instructionData.instructionConcatenated.memoText;
                            instruction += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
                            this.specificInstructionText.set(instruction + this.instructionToUpdate());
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

    initialize() {
        this.upperGridData.set([]);
        this.applyOnce.set(false);
        this.upperGridConfig.set(this.getRouteCodeGridConfig());
        this.lowerGridData.set([]);
        this.lowerGridConfig.set(this.getRouteCodeOperationStepsGridConfig());
        this.upperToLowerMap.set({});
        this.mtsnToHtmlMap.set({});
        this.specificInstructionText.set("");
        this.instructionToUpdate.set("");
        this.getSpecificInstructions(this.specificInstruction(), true);
        this.loadRouteCode();
        this.setAttachment();
    }

    getRouteCodeGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.upperGridContainer); 
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeGridColumns(this.lang());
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
                this.currentRouteCode.set(e.data);
                this.loadRouteCodeStepOperations();
            }
        };
        return gridConfig;
    }

    getVariMessage(msg) {
        return this.lang()[msg] ? this.lang()[msg] : msg;
    }

    loadRouteCode() {
        setTimeout(()=>{
            this.upperGridData.set(this.routeCodeList().map(row => {
                row.selected = false;
                row.updated = false;
                return row;
            }));
            this.lowerGridData.set([]);
            this.upperToLowerMap.set({});
        }, 0);
    }

    loadRouteCodeStepOperations() {
        const currentRouteCode = this.currentRouteCode();
        const upperToLowerMap = this.upperToLowerMap();
        if (upperToLowerMap[currentRouteCode.routeCode]) {
            this.lowerGridData.set(upperToLowerMap[currentRouteCode.routeCode]);
        } else {
            let params = {
                "routeCode":         currentRouteCode.routeCode,
                "auditTrailRevision":currentRouteCode.auditTrailRevision,
                "routeNumber":       currentRouteCode.routeNumber,
                "routingSequenceId": currentRouteCode.routingSequenceId,
                "planNumber":        currentRouteCode.planNumber,
                "planRevision":      currentRouteCode.planRevision,
                "businessUnit":      currentRouteCode.businessUnit ? currentRouteCode.businessUnit : this.userData.businessUnit
            };
            this.angularDataService.getRouteOpStepRelForWorkInstrcutionMassUpdate(params).then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.routeOperationStepList) {
                        this.lowerGridData.set(data.routeOperationStepList);
                        const map = this.upperToLowerMap();
                        map[currentRouteCode.routeCode] = data.routeOperationStepList;
                        this.upperToLowerMap.set(map);
                        setTimeout(() => {
                            this.specificInstructionText.set("");
                        }, 0);
                        this.setAttachment();
                        this.currentStepSn.set(null);
                        this.currentStep.set({});
                    }
                });
        }
    }

    refreshDataGrids() {
        const upperGrid = this.upperGridComponent();
        const lowerGrid = this.lowerGridComponent();
        if (upperGrid) {
            let dataGrid = upperGrid.getGridInstance();
            dataGrid.refresh();
        }
        if (lowerGrid) {
            let dataGrid = lowerGrid.getGridInstance();
            dataGrid.refresh();
        }
    }

    getRouteCodeOperationStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.getRouteCodeOperationStepsColumns(this.lang());
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentStepSn.set(e.data.stepOrder);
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
            "dataField":    'auditTrailRevision',
            "caption":      lang.AUDIT_TRAIL_REVISION
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routeDesc',
            "caption":      lang.DESCRIPTION
        }, {
            "alignment":    'center',
            "allowEditing": false,
            "dataField":    'routingRevision',
            "caption":      lang.ROUTING_REVISION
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
        if (this.applyOnce()) {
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
        const gridData = this.upperGridData();
        gridData.forEach(row => {
            if (!row.updated) {
                row.selected = true;
            }
        });
        this.upperGridData.set([...gridData]);
    }

    unSelectAll() {
        const gridData = this.upperGridData();
        gridData.forEach(row => {
            if (!row.updated) {
                row.selected = false;
            }
        });
        this.upperGridData.set([...gridData]);
    }

    applyUpdates() {
        const gridData = this.upperGridData();
        let selectedRows = gridData.filter(row => row.selected == true);
        let params = {
            "routeCodeList":       selectedRows,
            "specificInstruction": this.specificInstruction(),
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
                    this.upperGridData.set([...gridData]);
                    this.applyOnce.set(true);
                }
            });
    }

    allowSelect() {
        const gridData = this.upperGridData();
        return gridData && gridData.length;
    }

    allowUpdate() {
        const gridData = this.upperGridData();
        return gridData && gridData.filter(row => row.selected == true).length;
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
        this.specificInstruction.set(specificInstruction);
        this.routeCodeList.set(routeCodeList);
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
   // mrpRevision?: string;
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
    auditTrailRevision?: number;
    routeNumber?: number;
    routingSequenceId?: number;
    routingRevision?: string;
    updated?: boolean;
    selected?: boolean;
}
