import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WOOpStepRelService } from "./woOpStepRel.service";
import $log from 'hlog';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { ProcessFindFormComponent, ProcessFindFormEvent } from "../../../common/findFormAngular/processFindForm/processFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "../../../common/findFormAngular/operationFindForm/operationFindForm.component";
import { element } from "angular";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate } from "src/sm_client/app/utils/dateUtils";
import { WoOpStepRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepRelRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { WoOpStepResultTextDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";


@Component({
    selector: 'work-order-operation-step',
    templateUrl: './woOpStepRel.html'
})
export class WOOpStepRelComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {
    
    isScreenReadOnly: boolean;;
    viewOnly: boolean;
    stepOrderAttachSettings: TipAttachmentSettings;
    auditTrailRouteRev: number;
    maxRouteRev: number;
    woOpStepRelGridCanEdit: boolean;
    gridCanEdit: boolean;
    workOrderStepGridContainer: string;
    workOrderStepGridGenericName: string;
    operationCodes: GOperation[];
    gridListConfig: TipGridConfig<WoOpStepResultTextDTO>;
    allowEditRouteFromHost: boolean;
    opStepListGridData: WoOpStepResultTextDTO[];
    opRecordedEdited: boolean;
    opNewRecord: boolean;
    newRec: number;
    continueModel: any;
    updatedOpSteps: WoOpStepResultTextDTO[];
    selectedStepIndex: number;
    operationNotes: string;
    selectedStep: WoOpStepResultTextDTO = {};
    workOrderStepGridHelper: GridHelper;
    selectedStepCopy: WoOpStepResultTextDTO = {};
    gridKey: WoOpStepResultTextDTO;
    index: number;
    lookUpParams: any = {};

    @ViewChild(GridComponent) woOpStepGridComponent: GridComponent;

    @ViewChild("stepOrderAttachment") stepOrderAttachComponent: TipAttachmentBarComponent;

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    processCodeFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processCodeFindFormInit(element: ProcessFindFormComponent) {
        this.processCodeFindForm.componentSetter(element);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(element);
    }

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    constructor(private woOpStepRelService: WOOpStepRelService,public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super("woOpStepRel", tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
 
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.activate();
        });
        
    }
    ngAfterViewInit(): void {
        this.workOrderStepGridHelper = new GridHelper(this.tipSharedService.dataService, this.workOrderStepGridContainer, this.workOrderStepGridGenericName, this.woOpStepGridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.domain.allAttachmentBarComponents = [ this.stepOrderAttachComponent];
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

       
        this.isScreenReadOnly = true;
        this.viewOnly = false;

        if (this.domain.selectedListRow && this.domain.selectedListRow.workOrderStatus != 'CMP'
                && this.domain.selectedListRow.manufacturingPlanRequired != 'T'
                && !this.checkWorkOrderCancelled(this.domain.selectedListRow)) {
            this.isScreenReadOnly = false;
        }

        if (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            this.viewOnly = true;
        }

    

       
        this.stepOrderAttachSettings = {
            "isViewOnly":          this.domain.screenIsViewOnly || this.viewOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.stepOrderAttachSettings);
        this.activate();
    }



    activate(): void {
        if (this.domain.selectedListRow) {
            this.auditTrailRouteRev = this.domain.selectedListRow.routeRev;
            this.maxRouteRev = this.domain.selectedListRow.routeRev;
        } else {
            this.auditTrailRouteRev = null;
            this.maxRouteRev = null;
        }
        this.woOpStepRelGridCanEdit = this.gridCanEdit;
        this.workOrderStepGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_CONTAINER;
        this.workOrderStepGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_GENERIC_NAME;
        this.operationCodes = [];
        this.getOperationCodes().then(data=>{
            if (!this.gridListConfig) {
                this.gridListConfig = this.getListGridConfigs();
            } else {
                let datagrid = this.woOpStepGridComponent.getGridInstance();
                let columns: string[] = [
                    'stepOrder',
                    'stepOrderDesc',
                    'stepOrderSub',
                    'operationCode',
                    'deptCode',
                    'workCenter',
                    'reworkStep',
                    'reworkType',
                    'operationHours',
                    'altOperation',
                    'priorityOverrideType',
                    'processCode',
                    'toolNum',
                    'skillLevel',
                    'mfgPercentageCmplt'
                ];
                datagrid.beginUpdate();
                for (let column of columns) {
                    datagrid.columnOption(column, 'allowEditing', this.domain.selectedListRow.planNumber == 0);
                    datagrid.columnOption(column, 'cssClass', this.domain.selectedListRow.planNumber != 0 ? 'readonly' : null);
                }
                datagrid.endUpdate();
            }
        });
        if (this.userData.businessUnitObj.allowEditRouteFromHost == "F") {
            this.allowEditRouteFromHost = false;
        } else {
            this.allowEditRouteFromHost = true;
        }
        this.opStepListGridData = [];
        this.getRouteCodeData();
        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = [];

        this.updatedOpSteps = [];
    }

    addStepRelation(): void {
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
        this.opNewRecord = true;
        let params: WoOpStepResultTextDTO = {
            "stepOrderSub":           1,
            "altOperation":           "N",
            "launchExternalType":     "N",
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "workOrder":              this.domain.selectedListRow.workOrder,
            "reworkStep":             'F',
            "businessUnit":           this.userData.businessUnit,
            "hostItemid":             0,
            "RStatus":                'A',
            "stepOrderAttachmentGrp": 0,
            "stepOrderMtsn":          0,
            "text":                   "",
            "textEdited":             false,
            "planApprovalStatus":     "APPROVED",
            "mfgPercentageCmplt":     0
        };
        this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
        if (this.selectedStepIndex > this.opStepListGridData.length) {
            this.selectedStepIndex = this.opStepListGridData.length;
        }
        this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
        this.selectedStep = params;
        this.newRec = this.selectedStepIndex;
        this.operationNotes = "";
        this.stepOrderAttachSettings.attachmentGrp = 0;
        let dataGrid = this.woOpStepGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedStepIndex]);
    }

    RowValidation(data: WoOpStepResultTextDTO): boolean {
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData.length; i++) {
                    if (this.opStepListGridData[i].stepOrder == data.stepOrder &&
                        this.opStepListGridData[i].stepOrderSub == data.stepOrderSub) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    let warningMessage = this.vari[0].DUPLICATE_ROUTING_STEP;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                response = false;
                let warningMessage = this.vari[0].BLANK_OPERATION_CODE;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            response = false;
            let warningMessage = this.vari[0].BLANK_STEP_ORDER;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I") {
            if (data.opControlInspection == "T" && data.launchExternalType != "S") {
                response = false;
                let warningMessage = this.vari[0].OPERATION_CODE_INSPECTION;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            let warningMessage = this.vari[0].OPERATION_CODE_NOT_INSPECTION;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return response;
    }

    saveStepRelation(): void {
        if (this.RowValidation(this.selectedStep) == true) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                setTimeout(() => {
                    this.newRec = this.selectedStepIndex;

                    //needed for only sending over edited records moving record edited and new rec checks to this method
                    this.updateSaveStepsList(this.selectedStep);
                }, 0);
            });
        }
    }

    updateSaveStepsList(selectedStep: WoOpStepResultTextDTO): void {
        if (this.opNewRecord) {
            this.updatedOpSteps.push(lodash.cloneDeep(selectedStep));
        } else {
            let recordAdded = false;
            for (var i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].groupId == selectedStep.groupId) {
                    this.updatedOpSteps[i] = lodash.cloneDeep(selectedStep);
                    recordAdded = true;
                    break;
                }
            }
            if (recordAdded == false) {
                this.updatedOpSteps.push(lodash.cloneDeep(selectedStep));
            }
        }

        this.opRecordedEdited = false;
        this.opNewRecord = false;
    }

    rowCancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            setTimeout(() => {
                if (this.opNewRecord == true) {
                    this.opStepListGridData.splice(this.selectedStepIndex, 1);
                    if (this.opStepListGridData.length > 0) {
                        if (this.selectedStepIndex == 0) {
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        } else {
                            this.selectedStepIndex--;
                            this.newRec = this.selectedStepIndex;
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        }
                        let dataGrid = this.woOpStepGridComponent.getGridInstance();
                        dataGrid.selectRows([this.selectedStep], false);
                        this.getOperationNotesData(this.selectedStep);
                    } else {
                        this.stepOrderAttachSettings.attachmentGrp = 0;
                        this.operationNotes = "";
                    }
                } else {
                    this.selectedStep = this.selectedStepCopy;
                    this.opStepListGridData[this.selectedStepIndex] = this.selectedStepCopy;
                    this.getOperationNotesData(this.selectedStep);
                }

                this.opRecordedEdited = false;
                this.opNewRecord = false;
            }, 0);
        });
    }

    deleteStepRelation(): void {
        this.domain.recordEdited = true;
        this.selectedStep.RStatus = 'I';
        this.updateSaveStepsList(this.selectedStep);
        this.opStepListGridData.splice(this.selectedStepIndex, 1);
        if (this.opStepListGridData.length > 0) {
            if (this.selectedStepIndex == 0) {
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            } else {
                this.selectedStepIndex--;
                this.newRec = this.selectedStepIndex;
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            }
            let dataGrid = this.woOpStepGridComponent.getGridInstance();
            dataGrid.selectRows([this.selectedStep], false);
        }
    }

    applyRequest(): void {
        let warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
         })
    }

    applyStepRelation(): void {
        var allowSave = true;
        for (var i = 0; i < this.opStepListGridData.length; i++) {
            if (this.RowValidation(this.opStepListGridData[i]) == false) {
                allowSave = false;
            }
        }

        if (allowSave == true) {
            let params: SaveWorkOrderDataRequestDTO = {
                "businessUnit":         this.userData.businessUnit,
                "isNew":                false,
                "workOrderRecord":      this.convertDatesForServer(this.domain.selectedListRow),
                "woOperationStepsList": this.updatedOpSteps,
                //skip adding a template
                "skipSpecificRouting":  true,
            };
            this.woOpStepRelService.saveOrUpdateWorkOrderData(params)
                .subscribe(data => {
                    $log.info('operationList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (this.domain.newRecord == true) {
                            this.domain.currentGridResults.push(data.workOrder);

                            this.domain.currentWoRecordIndex = (this.domain.currentGridResults.length - 1);
                        } else {
                            this.domain.currentGridResults[this.domain.currentWoRecordIndex] = data.workOrder;
                        }
                        if (this.domain.selectedListRow == null) {
                            this.domain.selectedListRow = {};
                        }
                        if (data.workOrder == null) {
                            data.workOrder = {};
                        }
                        this.domain.selectedListRow = {
                            ...this.domain.selectedListRow,
                            ...data.workOrder
                        };
                        this.convertDates(this.domain.selectedListRow);
                        this.auditTrailRouteRev = this.domain.selectedListRow.routeRev;
                        this.maxRouteRev = this.domain.selectedListRow.routeRev;
                        this.opStepListGridData = data.woOperationStepsList;
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;

                        for (var j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }

                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.newRec = this.selectedStepIndex;
                        this.updatedOpSteps = [];
                    }
                });
        }
    }

    modelClickYes(): void {
        this.continueModel();
    }

    cancelRequest(): void {
        let warningMessage = this.vari[0].CANCEL_SESSION_CHANGES;
        this.continueModel = this.cancelStepRelation;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
         })
    }

    cancelStepRelation(): void {
        this.domain.recordEdited = false;
        this.opNewRecord = false;
        this.opRecordedEdited = false;
        this.opStepListGridData = [];
        this.activate();
    }

    getListGridConfigs(): TipGridConfig<WoOpStepResultTextDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.workOrderStepGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woOpStepRelService.getListGridColumns(this.vari[0], this.domain.selectedListRow.planNumber);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.active && !this.domain.screenIsViewOnly && this.canEditSteps() && !this.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedStepIndex = 0;
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
            }
            e.component.columnOption("operationCode", "allowEditing", false);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.opRecordedEdited == false) {
                this.selectedStepIndex = this.opStepListGridData.indexOf(e.selectedRowsData[0]);
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                this.getOperationNotesData(this.opStepListGridData[this.selectedStepIndex]);
            } else {
                e.component.selectRowsByIndexes([this.selectedStepIndex]);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost) {
                e.rowElement.classList.add('disabled-row')
            }
        };

        gridConfig.onInitNewRow = (e) => {
            e.data.stepOrderSub = 1;
            e.data.altOperation = "N";
            e.data.launchExternalType = "N";
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
            e.data.mfgPercentageCmplt = 0;
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = this.opStepListGridData.indexOf(e.data);
            if ((this.opRecordedEdited == true && e.key != this.selectedStep) || (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.opRecordedEdited == false) {
                this.newRec = this.opStepListGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns( columns );
        //     $.each(columns, function (index, col) {
                // if (col.dataField === 'operationCode') {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.operationCode) {
                //             container.append(`${options.data.operationCode} `);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly && !(this.domain.active == false || this.domain.screenIsViewOnly == true || this.domain.selectedListRow.planNumber != 0)) {
                //             container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(this.scope));
                //         }
                //     };
    
                // }
                // if (col.dataField === 'deptCode') {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.deptCode) {
                //             container.append(`${options.data.deptCode} `);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
                //             container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.departmentFind(${options.rowIndex})"></i>`)(this.scope));
                //         }
                //     };
                //     col.editCellTemplate = (cellElement, options) => {
                //         $('<div>')
                //             .appendTo(cellElement)
                //             .dxTextBox({
                //                 "value":     options.data.deptCode,
                //                 "inputAttr": {
                //                     'style': "text-transform: uppercase"
                //                 },
                //                 "onValueChanged": (e) => {
                //                     if (!this.opRecordedEdited) {
                //                         this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                //                     }
                //                     options.setValue(e.value ? e.value.toUpperCase() : '');
                //                     this.domain.recordEdited = true;
                //                     this.opRecordedEdited = true;
                //                 }
                //             });
                //         if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
                //             let template = "";
                //             template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                //             style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.departmentFind(${options.rowIndex})">`;
                //             template += `</i>`;
                //             cellElement.append(this.$compile(template)(this.scope));
                //         }
                //     };
                // }
        //         if (col.dataField === 'processCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.processCode) {
        //                     container.append(`${options.data.processCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openProcessCodeFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.processCode,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             if (!this.opRecordedEdited) {
        //                                 this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        //                             }
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             this.domain.recordEdited = true;
        //                             this.opRecordedEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openProcessCodeFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if (col.dataField === 'toolNum') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.toolNum) {
        //                     container.append(`${options.data.toolNum} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.toolNum,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             if (!this.opRecordedEdited) {
        //                                 this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        //                             }
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             this.domain.recordEdited = true;
        //                             this.opRecordedEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if (col.dataField === 'skillLevel') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.skillLevel) {
        //                     container.append(`${options.data.skillLevel} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.skillLevel,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             if (!this.opRecordedEdited) {
        //                                 this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        //                             }
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             this.domain.recordEdited = true;
        //                             this.opRecordedEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if (col.dataField === 'workCenter') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.workCenter) {
        //                     container.append(`${options.data.workCenter} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.workCenterFind(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.workCenter,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             if (!this.opRecordedEdited) {
        //                                 this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        //                             }
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             this.domain.recordEdited = true;
        //                             this.opRecordedEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.workCenterFind(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //     });
        // };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.row) {
          
                if (e.dataField == "priorityOverrideType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged =  (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.priorityOverrideType = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "altOperation") {
                     e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.altOperation = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationHours") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.operationHours = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.reworkType = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkStep") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.reworkStep = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                   
                } else if (e.dataField == "opControlOsp") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlOsp = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlManufacturing") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlManufacturing = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlInspection") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlInspection = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyMfg") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyMfg = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyNcr") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyNcr = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyScrap") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyScrap = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyAccepted") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyAccepted = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "launchExternalType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.launchExternalType = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationStatus") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.operationStatus = args.value.toUpperCase();
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderSub") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrderSub = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderDesc") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrderDesc = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrder") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrder = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "mfgPercentageCmplt") {
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.mfgPercentageCmplt = args.value;
                        this.domain.recordEdited = true;
                        this.opRecordedEdited = true;
                    };
                    e.editorOptions.format = "#0";
                }
            }
        };

        return gridConfig;
    }

    openFindFormFromGridRow(options: any): void {
        let index = options.rowIndex;
        if(this.opRecordedEdited && index != this.selectedStepIndex) {
            return;
        }
        switch(options.column.name) {
            case "deptCode":
                this.departmentFind(index);
                break;
            case "processCode":
                this.openProcessCodeFindForm(index);
                break;
            case "toolNum":
                this.openAssetNumberFindFormModal(index);
                break;
            case "skillLevel":
                this.openSkillLevelFindFormModal(index);
                break;
            case "workCenter":
                this.workCenterFind(index);
                break;
            case "operationCode":
                this.openOperationFindForm(index);
                break;
        }
    }

    openOperationFindForm(index: number): void {
        if (this.domain.active && !this.isScreenReadOnly) {
            let datagrid = this.woOpStepGridComponent.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows([this.selectedStep], false);
            setTimeout(() => {
                this.lookUpParams = {
                    "unsetAll": true
                };
                this.operationFindForm.loadComponent().then(element => {
                    element.showFindForm();
                })
            }, 0);
        }
    }

    selectOperationFind (rows: OperationFindFormEvent): void {
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
            }
            this.gridKey.operationCode = rows[0].operationCode;
            this.gridKey.operationDesc = rows[0].operationDesc;
            this.gridKey.opcodeRevision = rows[0].revision;
            this.gridKey.opControlInspection = rows[0].opControlInspection;
            this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
            this.gridKey.opControlOsp = rows[0].opControlOsp;
            this.gridKey.reworkStep = rows[0].reworkStep;
            this.gridKey.launchExternalType = rows[0].launchExternalType;
            this.gridKey.planNumber = rows[0].planNumber;
            this.gridKey.planRevision = rows[0].planRevision;
            this.gridKey.goperationHistPk = rows[0].goperationHistPk;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    fillRowOpCodeDesc (row: any): void {
        for (let j = 0; j < this.operationCodes.length; j++) {
            if (row.operationCode == this.operationCodes[j].operationCode) {
                row.operationDesc = this.operationCodes[j].operationDesc;
                row.opcodeRevision = this.operationCodes[j].revision;
                row.opControlInspection = this.operationCodes[j].opControlInspection;
                row.opControlManufacturing = this.operationCodes[j].opControlManufacturing;
                row.opControlOsp = this.operationCodes[j].opControlOsp;
                row.reworkStep = this.operationCodes[j].reworkStep;
                row.businessUnit = this.operationCodes[j].businessUnit;
                row.launchExternalType = this.operationCodes[j].launchExternalType;
                row.planNumber = this.operationCodes[j].planNumber;
                row.planRevision = this.operationCodes[j].planRevision;
                row.goperationHistPk = this.operationCodes[j].goperationHistPk;
            }
        }
    }


    getRouteCodeData(): void {
        if (this.domain.selectedListRow && this.auditTrailRouteRev <= this.domain.selectedListRow.routeRev && this.auditTrailRouteRev != null) {
            let params: WoOpStepRelRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "routeRev":     this.auditTrailRouteRev,
                "businessUnit": this.userData.businessUnit
            };

            this.woOpStepRelService.getWoOpStepRel(params)
                .subscribe(data => {
                    $log.info('operationList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.opStepListGridData = data.woOpStepList;
                    }
                });
        }
    }


    onValueChanged(e: any, options: any): void {

        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        let column = options.column.name;
        options.data[column] = lodash.upperCase(e.value);
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }


    showFindFormEllipses(options: any): boolean {
        return options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly
    }

    getOperationCodes(): Promise<void> {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };

        return firstValueFrom(this.woOpStepRelService.getAllRoutingOpCodes(params)).then(data => {
            $log.info('routingList: ', data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.operationCodes = data.operationList;
            }
        });
    }

    getOperationNotesData(data: WoOpStepResultTextDTO): void {
    
        $log.info("getOperationNotesData: ", data);

        if (data) {
            this.stepOrderAttachSettings.isViewOnly = this.domain.screenIsViewOnly || (data.fromHost == 'T' && !this.allowEditRouteFromHost) || !this.canEditSteps() || this.viewOnly;
            this.stepOrderAttachSettings.attachmentGrp = data.stepOrderAttachmentGrp;
            this.operationNotes = data.text;
        }
    }

    departmentFind(idx: number): void {
        this.index = idx;
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    departmentFindFormGridClickOK(rows: DepartmentFindFormEvent): void {

        if (rows[0].deptCode != this.opStepListGridData[this.index].deptCode) {
            this.opStepListGridData[this.index].deptCode = rows[0].deptCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openProcessCodeFindForm (idx: number): void {
        this.index = idx;
       
        this.processCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    processCodeFindFormGridClickOK ( selectedRow: ProcessFindFormEvent ): void {
        if (selectedRow[0].processCode != this.opStepListGridData[this.index].processCode) {
            this.opStepListGridData[this.index].processCode = selectedRow[0].processCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openAssetNumberFindFormModal(idx: number): void {
        this.index = idx;
      
        this.assetNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
        let selectedRows = rows[0].selectedRows;
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].toolNum != this.opStepListGridData[this.index].toolNum) {
            this.opStepListGridData[this.index].toolNum = selectedRows[0].toolNum;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openSkillLevelFindFormModal(idx: number): void {
        this.index = idx;
      
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    skillLevelFindFormGridClickOK(rows: SkillLevelFindFormEvent): void {
        let selectedRowData = rows[0];
        if (selectedRowData && selectedRowData.skillLevel && selectedRowData.skillLevel != this.opStepListGridData[this.index].skillLevel) {
            this.opStepListGridData[this.index].skillLevel = selectedRowData.skillLevel;
        }
    }

    workCenterFind(idx: number): void {
        this.index = idx;
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workCenterFindFormGridClickOK(data: WorkCenterFindFormEvent): void {
        let row = data[0];
        if (row.workCenter != this.opStepListGridData[this.index].workCenter) {
            this.opStepListGridData[this.index].workCenter = row.workCenter;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    updateText(): void {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.text = this.operationNotes;
        this.selectedStep.textEdited = true;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    saveAttachments(grp: number): void {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.stepOrderAttachmentGrp = grp;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    canEditSteps(): boolean {
        return this.domain.selectedListRow && !this.checkWorkOrderNotOpen(this.domain.selectedListRow);
    }


    convertDates( elem: any ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = dateToFrmtDateDetailedWithoutAmPm(new Date(elem.dateModifiedRouting));
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    convertDatesForServer( elem: any ) {
        let newElem = lodash.cloneDeep(elem);
        if ( newElem.adddate ) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = dateToFrmtDate(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = frmtDateDetailedToDate(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
    
    
    
}