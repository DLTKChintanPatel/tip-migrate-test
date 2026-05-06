import { Router, RouterModule } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { SpecificInstructionDomain } from './specificInstruction.domain';
import { SpecificInstructionService } from './specificInstruction.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import { isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { MESSAGE_DIALOG_BOX, MODULE_NAME } from '../../common/enums-angular';
import { SpecificInstructionCommonController } from './specificInstructionCommon.controller';
import { SpecificInstructionListService } from './specificInstructionList/specificInstructionList.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
import { ManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularSplitModule } from 'angular-split';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

export interface StateInfoObjectType  {
	state: any;
  accessType?: any;
}

@Component({
	selector: 'specific-instruction',
    templateUrl: './specificInstruction.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        AngularSplitModule,
        PartNumberFindFormComponent,
        OperationFindFormComponent,
        WorkOrderFindFormComponent,
        RouteCodeFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class SpecificInstructionComponent extends SpecificInstructionCommonController implements OnInit, AfterViewInit, OnDestroy {
  mdManufacturingPlanDomain: MdManufacturingPlanDomain;
  messageDialogBoxService: any;
  tipSharedService: TipSharedService;
  angularDataService: AngularDataService;
  domain: SpecificInstructionDomain;
  specificInstructionService: SpecificInstructionService;
  displayDetail = signal<boolean | null>(null);
  partNumberMRUValues = signal<string[]>([]);
  workOrderMRUValues = signal<string[]>([]);
  approvalStateUrl = signal<string>('');
  hideRefreshBtn = signal<boolean>(false);
  hideAddToPlan = signal<boolean>(false);
  hideCurrentOpFilter = signal<boolean>(false);
  findFormParams: any = {};
  showSpecificInstruction = signal<boolean | undefined>(undefined);
  readonly customTopicCode: string = "PLAN-UPDATE";
  topicSubscribers: any[] = [];

  operationStepsGridComponent = viewChild<GridComponent>('operationStepsGridComponent');
  partNumberFindFormComponent = viewChild(PartNumberFindFormComponent);
  workOrderFindFormComponent = viewChild(WorkOrderFindFormComponent);
  routeCodeFindFormComponent = viewChild(RouteCodeFindFormComponent);
  operationFindFormComponent = viewChild(OperationFindFormComponent);
  operationStepsGridHelper: any;

  constructor(specificInstructionService: SpecificInstructionService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanDomain : MdManufacturingPlanDomain, specificInstrucionListService: SpecificInstructionListService, public notificationService: NotificationService, router: Router){
        super("specificinstruction", angularDataService, specificInstructionDomain, navigationService,  tipSharedService, mdManufactruingPlanDomain, specificInstrucionListService, notificationService, router);
        this.domain = specificInstructionDomain;
        this.mdManufacturingPlanDomain = mdManufactruingPlanDomain;
        this.tipSharedService = tipSharedService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.specificInstructionService = specificInstructionService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));

        let currentAccessVariable = this.userData.moduleId === 'SFE'
            ? this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 : this.userData.menuAccessMap.SNfrmSnSpecInstruct218;// Needs to be checked when iFrame module is implemented

        this.domain.accessType.set(currentAccessVariable && currentAccessVariable.accessType === "E" ? 'E' : 'V');
        this.domain.isNew.set(false);
        this.operationStepsGridContainer = "specInstSplitScreenOpStepGridContainer";
        this.operationStepsGridGenericName = "specInstSplitScreenOpStepGridGenericName";
    }

    ngOnDestroy(): void {
      super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        if (this.displayDetail() == null) {
            this.displayDetail.set(true);
        }
        if (!this.userData.menuAccessMap.SNfrmSnSpecInstruct218 && !this.userData.menuAccessMap.SFEfrmSnSpecInstruct828) {
            this.warningMessage = this.lang().NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.navigate(['error'], { "data": this.warningMessage });
        }
        this.isFromMfgPlan.set(this.tipSharedService.stateInfoService.stateInfo.currentState.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions'));
        this.approvalStateUrl.set("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mdmanufacturingplanspecificsnstructionapprovals");
        if (!this.isFromMfgPlan()) {
            this.approvalStateUrl.set("/app/codemaintenance/specificinstructionapprovals");
        }
        this.hideRefreshBtn.set(false);
        if (!this.isInMfgPlanSpecificInstruction()) {
            this.hideRefreshBtn.set(true);
            this.hideAddToPlan.set(true);
            this.hideCurrentOpFilter.set(true);
            this.showSpecificInstruction.set(false);
           // hideFirstPane('specificInstructionSplitter');
        } else {
            this.displayDetail.set(false);
        }

        this.initStateForManufacturingPlan();
        if (!(this.tipSharedService.stateInfoService.stateInfo.previousState == '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions'
            || this.tipSharedService.stateInfoService.stateInfo.previousState == '/app/codemaintenance/specificinstruction')) {
            this.getSfeSetup();
        }
        this.subscribeToEventQueueService(this.domain, 'HIDE_HEADER', () => {
            this.displayDetail.set(false);
        });
        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_CHANGED', () => {
            if (this.isInMfgPlanSpecificInstruction()) {
                this.displayDetail.set(true);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'SUBSCRIBE_PLAN_UPDATE', () => {
            this.subscribeToParentMfgPlanForUpdate();
        });
        this.subscribeToParentMfgPlanForUpdate();
    }

    updateRecordField(field: string, value: any): void {
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({ ...r, [field]: value }));
    }

    ngAfterViewInit(): void {
        const operationStepsGridComponent = this.operationStepsGridComponent();
        if (operationStepsGridComponent) {
            this.operationStepsGridHelper = new GridHelper(this.angularDataService, this.operationStepsGridContainer, this.operationStepsGridGenericName, operationStepsGridComponent.getGridInstance());
            this.domain.operationStepsGridComponent.set(operationStepsGridComponent);
        }
        if(this.isFromMfgPlan()) {
            this.operationStepsGridConfig.set(this.getOperationStepsGridConfig());
        }
    }

    subscribeToParentMfgPlanForUpdate (): void {
        if (this.isFromMfgPlan()
            && !objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord))
        {
            let sn: number = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "APPROVED") {
                let topic: string = this.customTopicCode + sn + this.userData.businessUnit;
                this.subscribeRecordToCustomTopic(topic, this.notificationService, this);
                this.getLatestManufacturingPlan();
            }
            this.subscribeAndLockStatusCheckOfParentPlan(sn);
        }
    }

    subscribeAndLockStatusCheckOfParentPlan(sn: number): void {
        let topic = MODULE_NAME.MFG + sn + this.userData.businessUnit;
        this.subscribeRecordToCustomTopic(topic, this.notificationService, this);

        this.getRecordLockStatusbyDomain(sn, MODULE_NAME.MFG).then(isLocked => {
            if (isLocked) {
                this.mdManufacturingPlanDomain.lockedByOther = true;
            } else {
                this.mdManufacturingPlanDomain.lockedByOther = false;
            }
        }).catch(error => {
            console.error('Failed to check lock status:', error);
            // Handle error if needed
        });
    }

    onNotificationArrived(data, topic, domain) {
        let sn: number = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
        let snTopic: string = this.customTopicCode + sn + this.userData.businessUnit;
        let snTopicPlan: string = MODULE_NAME.MFG + sn + this.userData.businessUnit;
        if (snTopic == topic) {
            if (!isNullOrUndefined(data.additionalData)) {
                this.mdManufacturingPlanDomain.setLatestMfgPlan(data.additionalData as ManufacturingPlanDTO);
            } else {
                this.getLatestManufacturingPlan();
            }
        } else if(snTopicPlan == topic){
            this.mdManufacturingPlanDomain.lockedByOther = true;
        } else {
            super.onNotificationArrived(data, topic, domain);
        }
    }

    getLatestManufacturingPlan() {
        let params: ManufacturingPlanRequestDTO = {
            planNumber: this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            businessUnit: this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit
        }
        this.angularDataService.getLatestManufacturingPlan(params).pipe(map(response => response.body )).subscribe(data =>{
            if (data.message) {
                $log.info('Unable to fetch manufacturing latest plan');
            } else {
                if (data.manufacturingPlan) {
                    this.mdManufacturingPlanDomain.setLatestMfgPlan(data.manufacturingPlan);
                }
            }
        });
    }

    refreshSpecificInstructionsList() {
      this.domain.lastCheckedLockSn = null;
      this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
    }


    canCurrentSelectedRecordBeDeleted() {
        return lodash.get(this.domain.currentSelectedSpecificInstructionRecord(), "specInstSn", null) != null && lodash.get(this.domain.currentSelectedSpecificInstructionRecord(), "RStatus", 'A') == 'A';
    }

    getSfeSetup() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return firstValueFrom(this.angularDataService.getSFEPwAdmin(params)
            .pipe(map(response => response.body )))
            .then(data => {
                $log.info('get sfepwadmin: ', data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.sfeSetup.set(data.sfePwAdmin);
                    this.domain.alwEditRouteInspStepOnly.set(lodash.get(this.domain.sfeSetup(), "alwEditRouteInspStepOnly", "F") == "T");
                }

            });
    }


    auditTrail() {
        this.domain.dispatchEvent("AUDIT_TRAIL");
    }

    copyHeader() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.dispatchEvent("SET_SCREEN_VIEW_ONLY");
            return;
        }
        this.domain.dispatchEvent("COPY_HEADER");
    }

    // Navigation
    prevEnabled() {
        let result = false;
        if ( this.domain.currentSpecificInstructionGridResults() && this.domain.currentRecordIndex() > 0 && !this.domain.isDataModified()) {
            result = true;
        }
        return result;
    }

    nextEnabled() {
        let result = false;
        if ( this.domain.currentSpecificInstructionGridResults() && this.domain.currentRecordIndex() < this.domain.currentSpecificInstructionGridResults().length - 1 && this.domain.currentRecordIndex() >= 0 && !this.domain.isDataModified()) {
            result = true;
        }
        return result;
    }

    prevRecord() {
        if (this.domain.currentSpecificInstructionGridResults() && this.domain.currentSpecificInstructionGridResults().length > 1 && this.domain.currentRecordIndex() > 0) {
            this.domain.currentRecordIndex.update(index => index - 1);
            this.domain.syncOperationStepSelection.set(this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected());
            this.setRecord(this.domain.currentSpecificInstructionGridResults()[this.domain.currentRecordIndex()]);
        }
    }

    nextRecord() {
        if (this.domain.currentSpecificInstructionGridResults() && this.domain.currentSpecificInstructionGridResults().length > 1 && this.domain.currentRecordIndex() < this.domain.currentSpecificInstructionGridResults().length - 1) {
            this.domain.currentRecordIndex.update(index => index + 1);
            this.domain.syncOperationStepSelection.set(this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected());
            this.setRecord(this.domain.currentSpecificInstructionGridResults()[this.domain.currentRecordIndex()]);
        }
    }

    firstRecord() {
        if (this.domain.currentSpecificInstructionGridResults() && this.domain.currentSpecificInstructionGridResults().length > 1) {
            this.domain.currentRecordIndex.set(0);
            this.domain.syncOperationStepSelection.set(this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected());
            this.setRecord(this.domain.currentSpecificInstructionGridResults()[this.domain.currentRecordIndex()]);
        }
    }

    lastRecord() {
        if (this.domain.currentSpecificInstructionGridResults() && this.domain.currentSpecificInstructionGridResults().length > 1) {
            this.domain.currentRecordIndex.set(this.domain.currentSpecificInstructionGridResults().length - 1);
            this.domain.syncOperationStepSelection.set(this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected());
            this.setRecord(this.domain.currentSpecificInstructionGridResults()[this.domain.currentRecordIndex()]);
        }
    }

    createNewSpecificInstruction() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displayDetail.set(true);
        }
        this.domain.dispatchEvent("CREATE_SPECIFIC_INSTRUCTION");
    }

    deleteSpecificInstruction() {
      this.domain.dispatchEvent("DELETE_SPECIFIC_INSTRUCTION");
    }

    reactivateSpecificInstruction() {
       this.domain.dispatchEvent("REACTIVATE_SPECIFIC_INSTRUCTION");
    }

    saveData() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
          this.domain.dispatchEvent("SAVE_DATA");
        });
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
            if (this.isInMfgPlanSpecificInstruction()) {
                this.displayDetail.set(false);
            }
            this.domain.dispatchEvent("CANCEL_CHANGES");
        });

    }

    openPartNumber() {
      this.partNumberFindFormComponent()?.showFindForm();
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        hideModal("#partNumberQuery");
        if (partNumberSelectedRows.length > 0) {
            this.domain.currentSelectedSpecificInstructionRecord.update(r => ({
                ...r,
                partNumber: partNumberSelectedRows[0].partNumber
            }));
        }
    }

    openOperationFindForm() {
        this.findFormParams = {};
        this.findFormParams.appliesTo = [];
        this.findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
        if (this.domain.alwEditRouteInspStepOnly()) {
            this.findFormParams.launchExternalTypeList = this.domain.allowedOpMethods();
        }
        // Directly set lookupParams on the child before calling showFindForm() so that
        // setAppliesToCheckbox() inside showFindForm() reads the correct params.
        // The parent is OnPush, so the [lookupParams] template binding won't propagate
        // until the next CD cycle — which is AFTER showFindForm() has already run.
        const opFindForm = this.operationFindFormComponent();
        if (opFindForm) {
            opFindForm.lookupParams = this.findFormParams;
            opFindForm.showFindForm();
        }
    }

    selectOperationFind(selectRow) {
        hideModal("#OperationFind");
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({
            ...r,
            operationCode: selectRow[0].operationCode
        }));
    }

    openWorkOrderFindForm () {
        showModal("#WorkOrderFind");
        this.workOrderFindFormComponent()?.showFindForm();
    }

    selectWorkOrderFind ( selectedRow ) {
        hideModal("#WorkOrderFind");
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({
            ...r,
            workOrder: selectedRow.workOrder
        }));
    }

    openRouteCodeFindForm() {
        showModal("#routeCodeQuery");
        this.routeCodeFindFormComponent()?.showFindForm();
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        hideModal("#routeCodeQuery");
        if (selectedRow && selectedRow.length > 0) {
            this.domain.currentSelectedSpecificInstructionRecord.update(r => ({
                ...r,
                routeCode:   selectedRow[0].routeCode,
                routeNumber: selectedRow[0].routeNumber
            }));
        }
    }

    // checkGoingToStateToSaveModifiedData (transitionInfo) {
    //     let goingToState = transitionInfo.goingToState;
    //     if ( goingToState == "app.codemaintenance.specificinstruction.specificinstructiondetails" ) {
    //         return false;
    //     }
    //     return true;
    // }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }

    openOperationCodeDetails() {
        if(this.domain.isNew()) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let stateParams = {};
        let stateInfoObj = this.getStateInfoForOpCodeRedirection();
        let { state, accessType } = stateInfoObj;
        const selectedStep = this.domain.selectedStep();
        if (selectedStep && selectedStep.operationCode) {
            stateParams = {
                "accessType":    accessType,
                "operationCode": (selectedStep ? selectedStep.operationCode : null),
                "planNumber":    lodash.get(selectedStep, "planNumber", null),
                "planRevision":  lodash.get(selectedStep, "planRevision", null),
            };
        } else {
            const currentRecord = this.domain.currentSelectedSpecificInstructionRecord();
            stateParams = {
                "accessType":    accessType,
                "operationCode": (currentRecord ? currentRecord.operationCode : null),
                "planNumber":    lodash.get(currentRecord, "planNumber", null),
                "planRevision":  lodash.get(currentRecord, "planRevision", null),
            };
        }
        this.navigate([state], stateParams);
    }

    getStateInfoForOpCodeRedirection() : StateInfoObjectType {
        if (this.isFromMfgPlan()) {
            return this.getMfgPlanOpCodeStateInfo();
        } else {
            return this.getGeneralOpCodeStateInfo();
        }
    }

    getMfgPlanOpCodeStateInfo() {
        return {
            "state":      "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodequery",
            "accessType": this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N"
        };
    }

    getGeneralOpCodeStateInfo() {
        return {
            "state": "/app/operationcode/operationcodequery"
        };
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    addSpecificInstructionToPlan() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.dispatchEvent("SET_SCREEN_VIEW_ONLY");
            return;
        }
        this.showWarningMessage("ADD_SPECIFIC_INSTRUCTION_TO_PLAN_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (this.isInMfgPlanSpecificInstruction()) {
                    this.displayDetail.set(true);
                }
                this.domain.isSpecficInstructionAddToPlan.set(true);
                this.domain.dispatchEvent("CREATE_SPECIFIC_INSTRUCTION");
            }
        });
    }

    disableAddToPlan () {
        const currentRecord = this.domain.currentSelectedSpecificInstructionRecord();
        let isDisable = (
            (objectIsEmpty(currentRecord) || !currentRecord.businessUnit)
        || (objectIsEmpty(this.mdManufacturingPlanDomain))
        || (objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord))
        || (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW")
        || (this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus()));

        if (!objectIsEmpty(currentRecord)
            && !objectIsEmpty(this.mdManufacturingPlanDomain)
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == currentRecord.planNumber) {
            isDisable = true;
        }

        return isDisable;
    }

    goToRoutingOperationSteps() {
        this.mdManufacturingPlanDomain.currentSelectedSpecificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord();
        this.mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose = this.domain.selectedStep();
        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingopstep'], {});
    }

    // getOperationStepsOfRoutingUnderMFGPlan() {
    //     if (this.isInMfgPlanSpecificInstruction()
    //      && this.domain.reloadOpSteps) {
    //         this.domain.reloadOpSteps = false;
    //         if (this.mdManufacturingPlanDomain) {
    //             let params = {
    //                 "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
    //                 "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
    //                 "businessUnit": this.userData.businessUnit
    //             };
    //             if (params.planNumber && params.planRevision && params.businessUnit) {
    //                 this.angularDataService.getManufacturingPlanRouteCode(params).pipe(map(response => response.body )).subscribe(data=> {
    //                     console.log(data);
    //                     if (data.message) {
    //                         this.warningMessage = data.message;
    //                         this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
    //                     } else {
    //                         if (!data) {
    //                             data = {};
    //                         }
    //                         this.domain.operationStepsGridData = data.operationSteps ? data.operationSteps : [];
    //                         if (this.domain.operationStepsGridData.length > 0) {
    //                             this.domain.selectedStep = this.domain.operationStepsGridData[0];
    //                             this.domain.createNewDisable = !this.canCreateSpecificInstruction();
    //                             this.domain.deleteDisable = !this.canEditSpecInst();
    //                             this.domain.operationStepsLoaded = true;
    //                             let dataGrid = this.operationStepsGridComponent.getGridInstance();
    //                             if (dataGrid) {
    //                                 dataGrid.refresh();
    //                             }
    //                         }
    //                     }
    //                 });
    //             }
    //         } else {
    //             this.domain.operationStepsGridData = [];
    //         }
    //     }
    // }

    // getSplitScreenOpStepsGridColums(lang : Map<string, string>) {
    //   let columns: Array<TipGridColumn> = [ {
    //         "alignment": 'center',
    //         "dataField": 'stepOrder',
    //         "caption":   lang["STEP_ORDER"]
    //     },
    //     {
    //         "alignment": 'center',
    //         "dataField": 'stepOrderDesc',
    //         "caption":   lang["STEP_ORDER_DESCRIPTION"]
    //     },
    //     {
    //         "alignment": 'center',
    //         "dataField": 'stepOrderSub',
    //         "caption":   lang["SUB_STEP_ORDER"]
    //     },
    //     {
    //         "alignment": 'center',
    //         "dataField": 'operationCode',
    //         "caption":   lang["OPERATION_CODE"]
    //     },
    //     {
    //         "alignment": 'center',
    //         "dataField": 'operationDesc',
    //         "caption":   lang["OPERATION_CODE_DESCRIPTION"]
    //     },
    //     {
    //         "alignment": 'center',
    //         "dataField": 'launchExternalType',
    //         "caption":   lang["OPERATION_METHOD"]
    //     }
    //     ];
    //     return columns;
    // }

    // getOperationStepsGridConfig() {
    //     var self = this;
    //     let gridConfig = GridComponent.getGridDefaultConfig(this.operationStepsGridContainer); //Load default config from Grid Component
    //     //When user reload the page then lang is null that's why we are passing empty object to prevent exception
    //     gridConfig.columns = this.getSplitScreenOpStepsGridColums(this.lang());
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig['selection'] = { "mode": 'single' };

    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = ( e ) => {
    //         $log.info( 'onContentReady', e );
    //         superOnContentReady(e);
    //         if ((!e.component.getSelectedRowsData() || (e.component.getSelectedRowsData() && e.component.getSelectedRowsData().length < 1)) && !self.objectIsEmpty(self.domain.selectedStep)) {
    //             let selectedIndex = self.domain.operationStepsGridData.indexOf(self.domain.selectedStep);
    //             e.component.selectRowsByIndexes([ selectedIndex ]);
    //         }
    //         let selectedOperationStepInPlanRouting = lodash.get(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
    //         if (this.domain.operationStepsLoaded && selectedOperationStepInPlanRouting) {
    //             let indexOfSelectedStep = e.component.getVisibleRows()
    //                 .filter(row => row.rowType == 'data')
    //                 .findIndex(row => row.data.stepOrder == selectedOperationStepInPlanRouting.stepOrder
    //                     && row.data.stepOrderSub == selectedOperationStepInPlanRouting.stepOrderSub
    //                     && row.data.operationCode == selectedOperationStepInPlanRouting.operationCode);
    //             if (indexOfSelectedStep > -1) {
    //                 e.component.selectRowsByIndexes([ indexOfSelectedStep ]);
    //                 lodash.set(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
    //             }
    //         }
    //     };
    //     gridConfig.onSelectionChanged = ( e ) => {
    //         $log.info( 'onSelectionChanged', e );
    //         let selectedIndex = self.domain.operationStepsGridData.indexOf(e.selectedRowsData[0]);
    //         self.domain.selectedStep = self.domain.operationStepsGridData[selectedIndex];
    //         // e.component.selectRowsByIndexes([selectedIndex]);
    //         self.domain.syncSpecificInstructionSelection = (self.isInMfgPlanSpecificInstruction()
    //             && !self.domain.showCurrentOperationSelected
    //             && !self.domain.syncOperationStepSelection);
    //         self.domain.createNewDisable = !self.canCreateSpecificInstruction();
    //         self.domain.deleteDisable = !self.canEditSpecInst();
    //         self.domain.dispatchEvent("OPERATION_STEP_SELECTION_CHANGED");
    //         self.domain.syncOperationStepSelection = false;
    //     };
    //     gridConfig.onRowClick = ( e ) => {
    //         $log.info( 'onRowClick', e );
    //     };
    //     return gridConfig;
    // }

    toggleShowCurrentOperation() {
        this.domain.showCurrentOperationSelected.set(!this.domain.showCurrentOperationSelected());
        this.domain.dispatchEvent("CURRENT_OPERATION_SWITCH_TOGGLED");
    }

    // broadCastToRefreshSpecList() {
    //     this.domain.goToFormViewWithSingleInst = true;
    //     this.router.navigate([this.convertStateToRoute('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist')]);
    // }

    // setCurrentOpFilter(flag) {
    //     this.domain.showCurrentOperationSelected  = flag;
    // }

    triggerDelete() {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSpecificInstruction();
            }
        });
    }

    toggleHeader() {
        this.displayDetail.set(!this.displayDetail());
    }

    // selectOperationStepBasedOnSelectedInstructionRecord() {
    //     if (this.isInMfgPlanSpecificInstruction() && this.domain.isListCreatedOutsideOfPlan) {
    //         return;
    //     }

    //     let curSpecificInst = this.domain.currentSelectedSpecificInstructionRecord;
    //     let selectedRowsData = this.getMatchedOperationStepRows(curSpecificInst);
    //     if (selectedRowsData && selectedRowsData.length > 0) {
    //         let selectedIndex = this.domain.operationStepsGridData.indexOf(selectedRowsData[0]);
    //         this.domain.selectedStep = this.domain.operationStepsGridData[selectedIndex];
    //         let dataGrid = this.operationStepsGridComponent.getGridInstance();
    //         dataGrid.selectRows(this.domain.selectedStep, false);
    //     } else {
    //         this.domain.selectedStep = {};
    //         this.deselectAllOperationStepRows();
    //     }
    //     this.domain.createNewDisable = !this.canCreateSpecificInstruction();
    //     this.domain.deleteDisable = !this.canEditSpecInst();
    //     this.domain.syncOperationStepSelection = false;
    // }

    // getMatchedOperationStepRows(curSpecificInst) {
    //     let selectedRowsData = this.domain.operationStepsGridData.filter(item => item.operationCode == curSpecificInst.operationCode
    //         && item.stepOrder == curSpecificInst.stepOrder
    //         && item.stepOrderSub == curSpecificInst.stepOrderSub);

    //     if (isNullOrEmpty(curSpecificInst.stepOrder) && isNullOrEmpty(curSpecificInst.stepOrderSub) && selectedRowsData.length == 0) {
    //         selectedRowsData = this.domain.operationStepsGridData.filter(item => item.operationCode == curSpecificInst.operationCode);
    //     }
    //     return selectedRowsData;
    // }

    // deselectAllOperationStepRows() {
    //     let dataGrid = this.operationStepsGridComponent.getGridInstance();
    //     let keys = dataGrid.getSelectedRowKeys();
    //     dataGrid.deselectRows(keys);
    // }

    isCreateButtonDisabled() {
        return this.domain.accessType() != 'E' || this.domain.createNewDisable() || this.domain.lockedByOther || (this.isFromMfgPlan() && (this.isDisabledFromMfgPlan() || this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus()));
    }

    isDeleteButtonDisabled() {
        return this.domain.accessType() != 'E' || this.domain.deleteDisable() || this.domain.lockedByOther || (this.isFromMfgPlan() && (this.isDisabledFromMfgPlan() || this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus())) || !this.canCurrentSelectedRecordBeDeleted();
    }

    isDisabledFromMfgPlan() {
        return  lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', null) != 'NEW'
            || lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.rStatus', null) != 'A'
            || lodash.get(this, 'userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType', null) != 'E'
			|| isObjectNullOrEmpty(this.domain.selectedStep());
    }

    dataModified(): void {
        this.domain.isDataModified.set(true);
    }
}
