import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOOpStepRelService } from "./woOpStepRel.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { ProcessFindFormComponent, ProcessFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { WoOpStepRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepRelRequestDTO.model";
import { DmWhereUsedDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { WoOpStepResultTextDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import NonconformanceService from "../../../nonconformance/nonconformance.service";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

export type StepOrderStepOrderSubPair = {
    stepOrder?: number,
    stepOrderSub?: number
}

export type WoOpStepRelAuditParam = {
    workOrder?: string,
    businessUnit?: string,
    stepOrderParam?: StepOrderStepOrderSubPair[]
}

@Component({
    selector: 'work-order-operation-step',
    templateUrl: './woOpStepRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        DepartmentFindFormComponent,
        WorkCenterFindFormComponent,
        ProcessFindFormComponent,
        AssetNumberFindFormComponent,
        SkillLevelFindFormComponent,
        OperationFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WOOpStepRelComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    // Signal properties (template-reactive properties)
    isScreenReadOnlySignal = signal<boolean>(true);
    viewOnlySignal = signal<boolean>(false);
    stepOrderAttachSettingsSignal = signal<TipAttachmentSettings>({} as TipAttachmentSettings);
    auditTrailRouteRevSignal = signal<number>(null);
    maxRouteRevSignal = signal<number>(null);
    gridListConfigSignal = signal<TipGridConfig<WoOpStepResultTextDTO>>(null);
    opStepListGridDataSignal = signal<WoOpStepResultTextDTO[]>([]);
    opRecordedEditedSignal = signal<boolean>(false);
    opNewRecordSignal = signal<boolean>(false);
    selectedStepIndexSignal = signal<number>(null);
    operationNotesSignal = signal<string>('');
    selectedStepSignal = signal<WoOpStepResultTextDTO>({});
    workOrderStepGridHelperSignal = signal<GridHelper>(null);
    isAppliedSignal = signal<boolean>(true);

    // Backward-compatible getters and setters
    get isScreenReadOnly(): boolean { return this.isScreenReadOnlySignal(); }
    set isScreenReadOnly(value: boolean) { this.isScreenReadOnlySignal.set(value); }

    get viewOnly(): boolean { return this.viewOnlySignal(); }
    set viewOnly(value: boolean) { this.viewOnlySignal.set(value); }

    get stepOrderAttachSettings(): TipAttachmentSettings { return this.stepOrderAttachSettingsSignal(); }
    set stepOrderAttachSettings(value: TipAttachmentSettings) { this.stepOrderAttachSettingsSignal.set(value); }

    get auditTrailRouteRev(): number { return this.auditTrailRouteRevSignal(); }
    set auditTrailRouteRev(value: number) { this.auditTrailRouteRevSignal.set(value); }

    get maxRouteRev(): number { return this.maxRouteRevSignal(); }
    set maxRouteRev(value: number) { this.maxRouteRevSignal.set(value); }

    get gridListConfig(): TipGridConfig<WoOpStepResultTextDTO> { return this.gridListConfigSignal(); }
    set gridListConfig(value: TipGridConfig<WoOpStepResultTextDTO>) { this.gridListConfigSignal.set(value); }

    get opStepListGridData(): WoOpStepResultTextDTO[] { return this.opStepListGridDataSignal(); }
    set opStepListGridData(value: WoOpStepResultTextDTO[]) { this.opStepListGridDataSignal.set(value); }

    get opRecordedEdited(): boolean { return this.opRecordedEditedSignal(); }
    set opRecordedEdited(value: boolean) { this.opRecordedEditedSignal.set(value); }

    get opNewRecord(): boolean { return this.opNewRecordSignal(); }
    set opNewRecord(value: boolean) { this.opNewRecordSignal.set(value); }

    get selectedStepIndex(): number { return this.selectedStepIndexSignal(); }
    set selectedStepIndex(value: number) { this.selectedStepIndexSignal.set(value); }

    get operationNotes(): string { return this.operationNotesSignal(); }
    set operationNotes(value: string) { this.operationNotesSignal.set(value); }

    get selectedStep(): WoOpStepResultTextDTO { return this.selectedStepSignal(); }
    set selectedStep(value: WoOpStepResultTextDTO) { this.selectedStepSignal.set(value); }

    get workOrderStepGridHelper(): GridHelper { return this.workOrderStepGridHelperSignal(); }
    set workOrderStepGridHelper(value: GridHelper) { this.workOrderStepGridHelperSignal.set(value); }

    get isApplied(): boolean { return this.isAppliedSignal(); }
    set isApplied(value: boolean) { this.isAppliedSignal.set(value); }

    // Non-signal properties (not used in template or not reactive)
    woOpStepRelGridCanEdit: boolean;
    gridCanEdit: boolean;
    workOrderStepGridContainer: string;
    workOrderStepGridGenericName: string;
    operationCodes: GOperation[];
    allowEditRouteFromHost: boolean;
    opStepListGridDataCopy: WoOpStepResultTextDTO[];
    newRec: number;
    continueModel: Function;
    updatedOpSteps: WoOpStepResultTextDTO[];
    selectedStepCopy: WoOpStepResultTextDTO = {};
    gridKey: WoOpStepResultTextDTO;
    index: number;
    lookUpParams: any = {};
    // We use a negative placeholderGroupId to uniquely track the order of newly added steps, ensuring they don't conflict with the group ids of already saved steps.
    placeholderGroupId: number = -1;

    // Signal-based ViewChild
    woOpStepGridComponent = viewChild<GridComponent>(GridComponent);
    stepOrderAttachComponent = viewChild<TipAttachmentBarComponent>("stepOrderAttachment");

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormComponent = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormComponent = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);

    processCodeFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    processCodeFindFormComponent = viewChild<ProcessFindFormComponent>(ProcessFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormComponent = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    skillLevelFindFormComponent = viewChild<SkillLevelFindFormComponent>(SkillLevelFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    constructor(
        public readonly woOpStepRelService: WOOpStepRelService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        public readonly nonconformanceService: NonconformanceService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super("woOpStepRel", domain, tipSharedService, router);

        // Effects needed for LazyLoadedChildHelper pattern
        effect(() => {
            const element = this.departmentFindFormComponent();
            if (element) this.departmentFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.workCenterFindFormComponent();
            if (element) this.workCenterFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.processCodeFindFormComponent();
            if (element) this.processCodeFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.assetNumberFindFormComponent();
            if (element) this.assetNumberFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.skillLevelFindFormComponent();
            if (element) this.skillLevelFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.operationFindFormComponent();
            if (element) this.operationFindForm.componentSetter(element);
        });
    }

    // Helper functions for signal updates
    updateAuditTrailRouteRev(value: number): void {
        this.auditTrailRouteRevSignal.set(value);
    }

    updateOperationNotes(value: string): void {
        this.operationNotesSignal.set(value);
        this.updateText();
    }

    updateStepOrderAttachSettings(settings: TipAttachmentSettings): void {
        this.stepOrderAttachSettingsSignal.set(settings);
    }
 
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.loadData();
        });
        
    }
    ngAfterViewInit(): void {
        this.workOrderStepGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.workOrderStepGridContainer, this.workOrderStepGridGenericName, this.woOpStepGridComponent().getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        const attachComp = this.stepOrderAttachComponent();
        if (attachComp) {
            this.domain.allAttachmentBarComponents = [attachComp];
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.isScreenReadOnly = true;
        this.viewOnly = false;
        this.isApplied = true;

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
        this.loadData();
    }

    loadData(): void {
        if (this.domain.selectedListRow) {
            this.auditTrailRouteRev = this.domain.selectedListRow.auditTrailRevision;
            this.maxRouteRev = this.domain.selectedListRow.auditTrailRevision;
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
                let datagrid = this.woOpStepGridComponent().getGridInstance();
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
        this.getRouteCodeData(false);
        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = null;

        this.updatedOpSteps = [];
    }

    addStepRelation(): void {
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
            "mfgPercentageCmplt":     0,
            "stepQty":                this.domain.selectedListRow.orderQty,
            "groupId":                this.placeholderGroupId--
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
        let dataGrid = this.woOpStepGridComponent().getGridInstance();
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
                    let warningMessage = this.lang().DUPLICATE_ROUTING_STEP;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                response = false;
                let warningMessage = this.lang().BLANK_OPERATION_CODE;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            response = false;
            let warningMessage = this.lang().BLANK_STEP_ORDER;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I") {
            if (data.opControlInspection == "T" && data.launchExternalType != "S") {
                response = false;
                let warningMessage = this.lang().OPERATION_CODE_INSPECTION;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            let warningMessage = this.lang().OPERATION_CODE_NOT_INSPECTION;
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
            let isAlreadyInStashes: boolean = false;
            for (let i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].stepOrder == selectedStep.stepOrder && this.updatedOpSteps[i].stepOrderSub == selectedStep.stepOrderSub) { 
                        // If an user deletes an existing step order relation and before hitting Apply adds another row with same unique combination (same step order and step order sub)
                        // then we can just merge these two operations to a single row like an update works. - ticket-2135279
                        let mergedStep: WoOpStepResultTextDTO = {
                            ...selectedStep,
                            gworkOrderOperStepsPk:  this.updatedOpSteps[i].gworkOrderOperStepsPk,
                            stepSn:                 this.updatedOpSteps[i].stepSn,
                            groupId:                this.updatedOpSteps[i].groupId,
                        }

                        this.updatedOpSteps[i] = mergedStep;
                        isAlreadyInStashes = true;
                        break;
                    }
            }
            if (isAlreadyInStashes == false) {
                this.updatedOpSteps.push(lodash.cloneDeep(selectedStep));
            }            
        } else {
            let recordAdded = false;
            for (let i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].groupId == selectedStep.groupId) {
                    if (selectedStep.groupId < 0 && selectedStep.RStatus == "I") {
                        this.updatedOpSteps.splice(i, 1);
                    } else {
                        this.updatedOpSteps[i] = lodash.cloneDeep(selectedStep);
                    }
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
        this.isApplied = false;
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
                        let dataGrid = this.woOpStepGridComponent().getGridInstance();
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
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "workOrder":      this.selectedStep.workOrder,
            "operationCode":  this.selectedStep.operationCode,
            "stepOrder":      this.selectedStep.stepOrder,
            "stepOrderSub":   this.selectedStep.stepOrderSub
        };
        this.nonconformanceService.getNcRecordList(request)
            .subscribe(data => {
                let doesNcExist = false;
                if(!data.message) {
                    for(var i = 0;i < data.ncList.length; i++) {
                        if(data.ncList[i].ncStatus != 'VD') {
                            doesNcExist = true;
                        }
                    }
                }
                if (doesNcExist) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().NC_RECORDS_ASSOCIATED_SO_OPERATION_STEP_CANNOT_BE_DELETED, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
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
                        let dataGrid = this.woOpStepGridComponent().getGridInstance();
                        dataGrid.selectRows([this.selectedStep], false);
                    }
                }
            });
    }

    applyRequest(): void {
        let warningMessage = this.lang().APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
         })
    }

    applyStepRelation(): void {
        let allowSave = true;
        for (let i = 0; i < this.opStepListGridData.length; i++) {
            if (this.RowValidation(this.opStepListGridData[i]) == false) {
                allowSave = false;
            }
        }
        
        if (allowSave == true) {
            this.updatedOpSteps.forEach(step => {
                if (step.groupId < 0) {
                    step.groupId = 0;
                }
            });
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
                    // TODO: Fix hlog usage - $log.info('operationList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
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
                        this.auditTrailRouteRev = this.domain.selectedListRow.auditTrailRevision;
                        this.maxRouteRev = this.domain.selectedListRow.auditTrailRevision;
                        this.opStepListGridData = data.woOperationStepsList;
                        this.opStepListGridDataCopy = lodash.cloneDeep(this.opStepListGridData);
                        this.domain.newRecord = false;

                        for (var j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }

                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.newRec = this.selectedStepIndex;
                        this.updatedOpSteps = [];
                        this.opRecordedEdited = false;
                        this.isApplied = true;
                        this.placeholderGroupId = -1;
                    }
                });
        }
    }

    modelClickYes(): void {
        this.continueModel();
    }

    cancelRequest(): void {
        let warningMessage = this.lang().CANCEL_SESSION_CHANGES;
        this.continueModel = this.cancelStepRelation;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.modelClickYes();
            }
         })
    }

    cancelStepRelation(): void {
        this.isApplied = true;
        this.opNewRecord = false;
        this.opRecordedEdited = false;
        this.opStepListGridData = [];
        this.placeholderGroupId = -1;
        this.loadData();
    }

    getListGridConfigs(): TipGridConfig<WoOpStepResultTextDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.workOrderStepGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woOpStepRelService.getListGridColumns(this.lang(), this.domain.selectedListRow.planNumber, (this.auditTrailRouteRev == this.domain.selectedListRow.auditTrailRevision));
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling.mode = "standard";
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
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.opRecordedEdited == false) {
                this.selectedStepIndex = this.opStepListGridData.indexOf(e.selectedRowsData[0]);
                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                this.getOperationNotesData(this.opStepListGridData[this.selectedStepIndex]);
            } else {
                e.component.selectRowsByIndexes([this.selectedStepIndex]);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowPrepared', e);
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
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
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
        
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.row) {
          
                if (e.dataField == "priorityOverrideType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged =  (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.priorityOverrideType = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "altOperation") {
                     e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.altOperation = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationHours") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.operationHours = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.reworkType = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "reworkStep") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.reworkStep = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                   
                } else if (e.dataField == "opControlOsp") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlOsp = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlManufacturing") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlManufacturing = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "opControlInspection") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.opControlInspection = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyMfg") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyMfg = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyNcr") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyNcr = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyScrap") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyScrap = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "qtyAccepted") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.qtyAccepted = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "launchExternalType") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.launchExternalType = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "operationStatus") {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.operationStatus = args.value.toUpperCase();
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderSub") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrderSub = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrderDesc") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrderDesc = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "stepOrder") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.stepOrder = args.value;
                        this.opRecordedEdited = true;
                    };
                } else if (e.dataField == "mfgPercentageCmplt") {
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if (!this.opRecordedEdited) {
                            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                        }
                        e.row.data.mfgPercentageCmplt = args.value;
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
            let datagrid = this.woOpStepGridComponent().getGridInstance();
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
        }
    }

    getRouteCodeData(isFromNavigation: boolean): void {
        if (this.domain.selectedListRow && this.auditTrailRouteRev <= this.domain.selectedListRow.auditTrailRevision && this.auditTrailRouteRev != null) {
            let params: WoOpStepRelRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "auditTrailRevision":     this.auditTrailRouteRev,
                "businessUnit": this.userData.businessUnit
            };

            this.woOpStepRelService.getWoOpStepRel(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('operationList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.opStepListGridData = data.woOpStepList;
                        this.opStepListGridDataCopy = lodash.cloneDeep(this.opStepListGridData);
                        if(listNullOrEmpty(this.opStepListGridData)) {
                            this.stepOrderAttachSettings.attachmentGrp = 0;
                            this.operationNotes = '';
                        }
                        if(isFromNavigation) {
                            let dataGrid: dxDataGrid = this.woOpStepGridComponent().getGridInstance();
                            dataGrid.refresh();
                        }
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
        this.opRecordedEdited = true;
    }

    showFindFormEllipses(options: any): boolean {
        return options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly && this.auditTrailRouteRev == this.domain.selectedListRow.auditTrailRevision;
    }

    getOperationCodes(): Promise<void> {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };

        return firstValueFrom(this.woOpStepRelService.getAllRoutingOpCodes(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('routingList: ', data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.operationCodes = data.operationList;
            }
        });
    }

    getOperationNotesData(data: WoOpStepResultTextDTO): void {
    
        // TODO: Fix hlog usage - $log.info("getOperationNotesData: ", data);

        if (data) {
            this.stepOrderAttachSettings.isViewOnly = this.domain.screenIsViewOnly
                || (data.fromHost == 'T' && !this.allowEditRouteFromHost)
                || !this.canEditSteps()
                || this.viewOnly
                || (this.auditTrailRouteRev != this.domain.selectedListRow.auditTrailRevision);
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
        }
    }

    openAssetNumberFindFormModal(idx: number): void {
        this.index = idx;
      
        this.assetNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
        let selectedRows = rows.selectedRows;
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].toolNum != this.opStepListGridData[this.index].toolNum) {
            this.opStepListGridData[this.index].toolNum = selectedRows[0].toolNum;
            this.opRecordedEdited = true;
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
        }
    }

    updateText(): void {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.text = this.operationNotes;
        this.selectedStep.textEdited = true;
        this.opRecordedEdited = true;
    }

    saveAttachments(grp: number): void {
        if (this.opRecordedEdited == false) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.stepOrderAttachmentGrp = grp;
        this.stepOrderAttachSettings.attachmentGrp = grp;
        this.opRecordedEdited = true;
    }

    canEditSteps(): boolean {
        return this.domain.selectedListRow && !this.checkWorkOrderNotOpen(this.domain.selectedListRow);
    }

    isStepOrderNotesDisable(): boolean {
        return  this.viewOnly || this.domain.active == false || this.domain.screenIsViewOnly == true
            || (this.domain.workInstructions.selectedOperationStep 
                && (this.domain.workInstructions.selectedOperationStep.operationStatus == 'C' ))
            || !this.canEditSteps()
            || (this.selectedStep && this.selectedStep.fromHost == 'T' && !this.allowEditRouteFromHost)
            || (this.auditTrailRouteRev != this.domain.selectedListRow.auditTrailRevision);
     }

    updateDmWhereUsedList(): void {
        // Get current settings by calling the signal function
        const currentSettings = this.stepOrderAttachComponent().settings();
        const dmWhereUsedDTOList: DmWhereUsedDTO[] = [];

        for (let savedOpStep of this.updatedOpSteps) {
            let prevOpStep = this.opStepListGridDataCopy?.find(opStep => opStep.gworkOrderOperStepsPk == savedOpStep.gworkOrderOperStepsPk);
            if (!prevOpStep || savedOpStep.stepOrderAttachmentGrp != prevOpStep.stepOrderAttachmentGrp) {
                dmWhereUsedDTOList.push({
                    prevAttachGrp: prevOpStep ? prevOpStep.stepOrderAttachmentGrp : 0,
                    attachmentGrp: savedOpStep.stepOrderAttachmentGrp,
                    moduleType:    currentSettings.moduleType,
                    businessUnit:  currentSettings.businessUnit,
                    operationCode: savedOpStep.operationCode,
                });
            }
        };

        // Update the local settings object (source) instead of attachment bar's input signal
        this.stepOrderAttachSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            dmWhereUsedDTOList: dmWhereUsedDTOList
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.stepOrderAttachSettings],
            this.stepOrderAttachComponent().attachmentService,
            this.stepOrderAttachComponent().lang()
        );
    }
     
    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.opRecordedEdited || !this.isApplied) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

    allowFirstAndPrev(): boolean {
        return this.auditTrailRouteRev > 1;
    }

    allowNextAndLast(): boolean {
        return this.auditTrailRouteRev < this.domain.selectedListRow.auditTrailRevision;
    }

    getWoOpRelDataForSpecificRouteRevision(nav: string): void {
        switch (nav) {
            case 'first':
                this.auditTrailRouteRev = 1;
                break;
            case 'prev':
                this.auditTrailRouteRev--;
                break;
            case 'next':
                this.auditTrailRouteRev++;
                break;
            case 'last':
                this.auditTrailRouteRev = this.domain.selectedListRow.auditTrailRevision;
                break;
        }
        this.getRouteCodeData(true);
        this.gridListConfig.columns = this.woOpStepRelService.getListGridColumns(this.lang(), this.domain.selectedListRow.planNumber, (this.auditTrailRouteRev == this.domain.selectedListRow.auditTrailRevision));
        this.isAttachmentBarViewOnly();
    }

    isAttachmentBarViewOnly(): void {
        this.stepOrderAttachSettings.isViewOnly = this.domain.screenIsViewOnly || this.viewOnly || (this.auditTrailRouteRev != this.domain.selectedListRow.auditTrailRevision);
        this.setupAttachBars(this.stepOrderAttachSettings);
    }

    showWoOpStepRelAuditTrailWarningModal(): void {
        this.tipSharedService.messageDialogBoxService.show(this.lang().SHOW_HISTORY_FOR_SELECTED_ROW, MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
            if(response == MESSAGE_DIALOG_BOX.YES) {
                this.loadWoOpStepRelAuditTrailData(true);
            } else if(response == MESSAGE_DIALOG_BOX.NO) {
                this.loadWoOpStepRelAuditTrailData(false);
            } else {
                return;
            }
        });
    }

    loadWoOpStepRelAuditTrailData(onlySelectedRecord: boolean): void {
        let stepParams: StepOrderStepOrderSubPair[] = [];
        this.opStepListGridData.forEach(step => {
            if(!onlySelectedRecord || (onlySelectedRecord && this.selectedStep.stepOrder == step.stepOrder && this.selectedStep.stepOrderSub == step.stepOrderSub)) {
                let tempStepParams: StepOrderStepOrderSubPair = {};
                tempStepParams.stepOrder = step.stepOrder;
                tempStepParams.stepOrderSub = step.stepOrderSub;
                stepParams.push(tempStepParams);
            }
        });
        let params: WoOpStepRelAuditParam = {
            "workOrder":    this.domain.selectedListRow.workOrder,
            "businessUnit": this.userData.businessUnit,
            "stepOrderParam":   stepParams
        }
        this.domain.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail("WO_OP", JSON.stringify(params), this.domain.selectedListRow.businessUnit);
        });
    }

}
