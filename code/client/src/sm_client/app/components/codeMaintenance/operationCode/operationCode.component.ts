// LINT_TAG DABD5A7B2EF3AE95814E48277B7D4A9D793D269FC3B0BABC1EFB14F789E7D49A
'use strict';
import $log from 'hlog';
import { RouterModule } from '@angular/router';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import lodash from 'lodash';
import { OperationCodeService } from './operationCode.service';
import { OperationCodeDomain } from './operationCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, MODULE_NAME } from './../../common/enums-angular';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils'
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { triStateCheckBoxToggled } from '../../../utils/dxUtils/dxCheckboxUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { map } from 'rxjs/operators';
import { isNullOrEmpty, isNullOrUndefined, objectIsEmpty } from '../../../utils/objectUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
import { OperationCodeCommonController } from './operationCodeCommon.controller';

@Component({
	selector: 'operation-code',
    templateUrl: './operationCode.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule
    ],
    providers: [MessageDialogBoxService]
})
export class OperationCodeComponent extends  OperationCodeCommonController implements OnInit, OnDestroy {
    operationCodeservice : OperationCodeService;
    angularDataService : AngularDataService;
    domain : OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    // MIGRATION: NavigationService replaced with NavigationService (available as this.navigationService)
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    // MIGRATION: Added missing properties from BaseComponentController
    userData: any;
    navigationService: NavigationService;
    tipSharedService: TipSharedService;
    warningMessage = signal<string>("");
    displayDetail = signal<boolean>(false);
    nmpOptions: { id: string; name: any; }[];
    isFromMfgPlan: any;
    approvalStateUrl: string;
    operationCodeAuditTrailListGridContainer: string;
    operationCodeAuditTrailListGenericName: string;
    newOperationCode: string;
    newOperationCodeDesc: string;
    newPlanNumber: any;
    newPlanRevision: any;
    newPlanApprovalStatus: string;
    operationCodeAuditTrailListGridConfig: any = {};
    operationCodeAuditTrailListGridData: any;
    queryState: string;
    listState: string;
    codeDetailsState: string;
    dataCaptureState: string;
    skillLevelRelationState: string;
    defectCodeRelationState: string;
    operationCodeAuditGrid = viewChild.required<GridComponent>(GridComponent);
    gridHelper: GridHelper;
    stateParams: any;
    topicSubscribers: any[] = [];
    readonly customTopicCode: string = "PLAN-UPDATE";

    constructor(operationCodeservice : OperationCodeService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, mdManufacturingPlanDomain : MdManufacturingPlanDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute) {
       super("operationCode", angularDataService, navigationService, operationcodedomain,  tipSharedService, router);
        this.domain = operationcodedomain;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.operationCodeservice = operationCodeservice;
        this.navigationService = navigationService;
        this.tipSharedService = tipSharedService;
        this.stateParams = this.activatedRoute.snapshot.params;

        // displayDetail is initialized as signal, no need for null check
        this.displayDetail.set(true);

        this.nmpOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.lang().NMP_PREVENT
        } ];

        let self = this;

        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }

        let mdMenuAccess = this.userData &&  this.userData.menuAccessMap.MDfrmOperation953
            ? this.userData.menuAccessMap.MDfrmOperation953.accessType : "N";

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGOperation828
            ? this.userData.menuAccessMap.SFEfrmGOperation828.accessType : "N";

        //As operation code menu item can be accessed from both sfe and md
        //that's why if both the access is restricted, then redirect to the error state
        if (mdMenuAccess == "N" && sfeMenuAccess == "N") {
            this.warningMessage.set(this.lang().NOT_AUTHORIZED);
            //what to do here ???
            this.navigate(['error'], { "data": this.warningMessage() });
        }

        if (isNullOrEmpty(this.domain.accessType)) {
            if (this.userData.moduleId == "SFE") {
                this.domain.accessType = sfeMenuAccess;
            } else if (this.userData.moduleId == "TIPQA") {
                this.domain.accessType = mdMenuAccess;
            }
        }

        this.subscribeToEventQueueService(this.domain, 'SUBSCRIBE_PLAN_UPDATE', () => {
            this.subscribeToParentMfgPlanForUpdate();
        });

        this.isFromMfgPlan = this.navigationService.getCurrentState().name
            .includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode');

        this.approvalStateUrl = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeapprovals";
        if (!this.isFromMfgPlan) {
            this.approvalStateUrl = "/app/operationcode/operationcodeapprovals";
           // this.mdManufacturingPlanDomain = {};
        } else {
            this.displayDetail.set(false);
            this.domain.accessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
        }
        this.initializeStateVariables();
        this.operationCodeAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_AUDIT_TRAIL_CONTAINER;
        this.operationCodeAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME;

        if (!(this.tipSharedService.stateInfoService.getPreviousState() == '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode'
            || this.tipSharedService.stateInfoService.getPreviousState() == '/app/operationcode')) {
            this.getSfeSetup();
        }

        this.subscribeToParentMfgPlanForUpdate();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.operationCodeAuditTrailListGridContainer, this.operationCodeAuditTrailListGenericName, this.operationCodeAuditGrid().getGridInstance());

    }

    subscribeToParentMfgPlanForUpdate (): void {
        if (this.isFromMfgPlan
            && !objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord))
        {
            let sn: number = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "APPROVED") {
                this.mdManufacturingPlanDomain.latestManufacturingPlan = {};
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
        let sn: number = 0;
        if (this.mdManufacturingPlanDomain?.currentSelectedRecord?.planNumber > 0) {
            sn = this.mdManufacturingPlanDomain?.currentSelectedRecord?.planNumber;
        }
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

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.operationCodeservice.getSFEPwAdmin(params)
            .subscribe(data => {
                if (isNullOrEmpty(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    hideManufactureElements() {
        return this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") ? false : true;
    }

    disabledRefreshBtn() {
        return this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist") ? false : true;
    }

    goToApprovals() {
        this.navigate(['/app/operationcode/operationcodeapprovals'], {});
    }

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

    setRecord(record) {
        // ✅ Add defensive validation for undefined record
        if (!record || !record.operationCode) {
            console.warn('Invalid record in setRecord - record is undefined or missing operationCode');
            // Try to recover by selecting the first valid record
            if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                record = this.domain.currentOperationCodeGridResults[0];
            } else {
                console.error('No valid records available in currentOperationCodeGridResults');
                return;
            }
        }

        if (this.domain?.currentSelectedOperationRecord?.goperationPk) {
            this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
        }
        this.domain.currentSelectedOperationRecord = record;
        this.refreshOperationCodeRecord(true);
        //this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.length - 1;
        this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev() {
        // ✅ Add upper bound check to prevent array index out of bounds
        return this.domain.saveDataDisable()
            && this.domain.currentOperationCodeGridResults
            && this.domain.currentOperationCodeGridResults.length > 1
            && this.domain.currentRecordIndex > 0
            && this.domain.currentRecordIndex < this.domain.currentOperationCodeGridResults.length;
    }

    allowNext() {
        return this.domain.saveDataDisable() && this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationCodeGridResults.length - 1;
    }
    // save data
    //how to handle these without scope?
    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
       // this.opCodeScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.domain.dispatchEvent('CANCEL_DATA');
      //  this.opCodeScope.$broadcast('CANCEL_DATA');
    }

    createNewOperationCode() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.dispatchEvent("SET_SCREEN_VIEW_ONLY");
            return;
        }
        this.domain.isNewOperationCodeMode = true;

        //oopCodeScope and state.go??
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails'], {});
        } else {
            this.navigate(['/app/operationcode/operationcodedetails'], {});
        }
        this.domain.dispatchEvent('CREATE_OPERATION_CODE');
    }

    triggerDelete() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.dispatchEvent("SET_SCREEN_VIEW_ONLY");
            return;
        }
        this.warningMessage.set(this.lang().DELETE_RECORD_CONFIRM);
        showModal('#operationCodeDeleteWarningModel');
        //angular.element("#operationCodeDeleteWarningModel").modal("show");
    }

    reactiveOperationCode() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().OPERATION_CODE);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.domain.currentSelectedOperationRecord.rstatus = "A";
                    this.deleteOrReactivateOperationCode();
                }
            });
    }

    openCopyOperationModal() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.dispatchEvent("SET_SCREEN_VIEW_ONLY");
            return;
        }
        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode) {
            this.newOperationCode = "";
            this.newOperationCodeDesc = "";
            if (this.isFromMfgPlan && !objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                this.newPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
                this.newPlanRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
                this.newPlanApprovalStatus = "NEW";
            } else {
                this.newPlanNumber = 0;
                this.newPlanRevision = 0;
                this.newPlanApprovalStatus = "APPROVED";
            }
            showModal("#copyOperationCodeModal");
            //angular.element("#copyOperationCodeModal").modal("show");
        }
    }

    copyOperation() {
        if ((this.domain.currentSelectedOperationRecord.operationCode != this.newOperationCode) && (this.newOperationCode != "")) {
            let params = {
                "businessUnit":          this.domain.currentSelectedOperationRecord.businessUnit,
                "oldOperationCode":      this.domain.currentSelectedOperationRecord.operationCode,
                "newOperationCode":      this.newOperationCode ? this.newOperationCode.toUpperCase() : "",
                "newOperationCodeDesc":  this.newOperationCodeDesc,
                "newPlanNumber":         this.newPlanNumber,
                "newPlanRevision":       this.newPlanRevision,
                "newPlanApprovalStatus": this.newPlanApprovalStatus,
                "oldPlanNumber":         this.domain.currentSelectedOperationRecord.planNumber,
                "oldPlanRevision":       this.domain.currentSelectedOperationRecord.planRevision
            };
            this.operationCodeservice.copyOperationCode(params).subscribe(data =>{
                if (data.message == "DUPLICATE_OPERATION_CODE") {
                    this.warningMessage.set(this.lang().DUPLICATE_OPERATION_CODE);
                    hideModal("#copyOperationCodeModal");
                    showModal("#operationCodeWarningModal");
                    // angular.element("#copyOperationCodeModal").modal("hide");
                    // angular.element("#operationCodeWarningModal").modal("show");
                } else if (data.message) {
                    this.warningMessage.set(data.message);
                    hideModal("#copyOperationCodeModal");
                    showModal("#operationCodeWarningModal");
                } else {
                    if (data.operationRecord) {
                        this.domain.operationCodeGridData = [...this.domain.operationCodeGridData, data.operationRecord];
                        this.domain.currentOperationCodeGridResults = [...this.domain.currentOperationCodeGridResults, data.operationRecord];
                        this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.length - 1;
                        this.domain.currentSelectedOperationRecord = data.operationRecord;
                        this.domain.saveDataDisable.set(true);
                        this.domain.copiedRecord = data.operationRecord;
                        this.domain.dispatchEvent('OPERATION_RECORD_CHANGED');
                    }
                }
            });
        } else {
            if (this.domain.currentSelectedOperationRecord.operationCode == this.newOperationCode) {
                this.warningMessage.set(this.lang().DUPLICATE_OPERATION_CODE);
                hideModal("#copyOperationCodeModal");
                showModal("#operationCodeWarningModal");
            } else if (!this.newOperationCode || this.newOperationCode == "") {
                this.warningMessage.set(this.lang().ENTER_OPERATION_CODE);
                hideModal("#copyOperationCodeModal");
                showModal("#operationCodeWarningModal");
            }
        }
    }

    warningModalClickOk() {
        if (this.warningMessage() == this.lang().DUPLICATE_OPERATION_CODE || this.warningMessage() == this.lang().ENTER_OPERATION_CODE) {
            hideModal("#operationCodeWarningModal");
            showModal("copyOperationCodeModal");
        }
    }

    openSpecificInstructions() {
        let state : string = "";
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            state = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionquery";
        } else {
            state = "/app/codemaintenance/specificinstruction/specificinstructionquery";
        }
        this.navigate([state], { "operationCode": (this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord.operationCode : null) });
    }

    initializeStateVariables(): void {
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            this.queryState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodequery";
            this.listState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist";
            this.codeDetailsState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails";
            this.dataCaptureState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedatacapture";
            this.skillLevelRelationState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeskilllevelrelation";
            this.defectCodeRelationState = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedefectcoderelation";
        } else {
            this.queryState = "/app/operationcode/operationcodequery";
            this.listState = "/app/operationcode/operationcodelist";
            this.codeDetailsState = "/app/operationcode/operationcodedetails";
            this.dataCaptureState = "/app/operationcode/operationcustomdatacapture";
            this.skillLevelRelationState = "/app/operationcode/operationcodeskilllevelrelation";
            this.defectCodeRelationState = "/app/operationcode/operationcodedefectrelation";
        }
    }

    showWarningMessageDialog(msg: string, decision: string) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    addPlanToOperationCode(): void {
        this.showWarningMessageDialog('WOULD_YOU_LIKE_TO_COPY_OPETATION_CODE_FOR_USE_IN_THE_MANUFACTURING_PLAN', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "operation": {
                        ...this.domain.currentSelectedOperationRecord,
                        "planNumber":         this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
                        "planRevision":       this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
                        "planApprovalStatus": this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus,
                        "commonOperation":    this.domain.currentSelectedOperationRecord.commonOperation
                    },
                    "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit
                };
                this.operationCodeservice.addOperationCodeToPlan(params).subscribe(data => {
                    if (data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let currentOperationCode = this.domain.currentSelectedOperationRecord;
                        let index = this.domain.operationCodeGridData.indexOf(currentOperationCode);
                        if (index != -1) {
                            this.domain.operationCodeGridData[index] = data.operation;
                            this.domain.currentSelectedOperationRecord = this.domain.operationCodeGridData[index];
                            this.domain.dispatchEvent('PLAN_ADDED_TO_OPERATION_CODE');
                            // this.opCodeScope.$broadcast('PLAN_ADDED_TO_OPERATION_CODE');
                        }
                    }
                });
            }
        });
    }

    disableAddToPlan(): boolean {
        return lodash.isEqual(this.domain.currentSelectedOperationRecord, {})
        || this.domain.currentSelectedOperationRecord == null
        || objectIsEmpty(this.mdManufacturingPlanDomain)
        || objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        ||  this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.domain.currentSelectedOperationRecord.planNumber != 0
        || this.domain.currentSelectedOperationRecord.commonOperation == "T"
        || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        || (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'))
        || (this.isFromMfgPlan && this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus());
        ;
    }


    disabledCopyOperation() {
        return this.domain.accessType != 'E'
        || lodash.isEqual(this.domain.currentSelectedOperationRecord, {})
        || this.domain.currentSelectedOperationRecord == null
        || !this.domain.currentSelectedOperationRecord.operationCode
        || this.domain.currentSelectedOperationRecord.rstatus == 'I'
        || (objectIsEmpty(this.mdManufacturingPlanDomain) ? false : objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord) ? false : this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW")
        || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        || (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'))
        || (this.isFromMfgPlan && this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus());
        ;
    }

    refreshList() {
        this.domain.dispatchEvent('REFRESH_OPERATION_CODE_LIST');
       // this.opCodeScope.$broadcast('REFRESH_OPERATION_CODE_LIST');
    }

    toggleShowCurrentOperation() {
        this.domain.showCurrentOperationSelected = !this.domain.showCurrentOperationSelected;
        this.domain.dispatchEvent('CHANGE_CURRENT_PLAN');
      //  this.opCodeScope.$broadcast('CHANGE_CURRENT_PLAN');
    }

    toggleHeader() {
        this.displayDetail.update(value => !value);
    }

    viewOnlyCheckForMfgPlan(): boolean {
        return this.isFromMfgPlan
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'I')
        || (!objectIsEmpty(this.mdManufacturingPlanDomain) && this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus());
    }

    openAuditTrailModal () {
       // angular.element( "#operationCodeAuditTrailWarningModal" ).modal( "show" );
        showModal("#operationCodeAuditTrailWarningModal");
        let params = {
            "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "planNumber":    lodash.get(this.mdManufacturingPlanDomain, 'currentSelectedRecord.planNumber', 0),
            "planRevision":  lodash.get(this.mdManufacturingPlanDomain, 'currentSelectedRecord.planRevision', 0)
        };
        this.operationCodeservice.getOperationCodeAuditTrail( params ).subscribe( data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.operationCodeAuditTrailListGridConfig = this.listAuditTrailGetGridConfig( this );
                if ( data.gOperationHistList ) {
                    this.operationCodeAuditTrailListGridData = data.gOperationHistList;
                } else {
                    this.operationCodeAuditTrailListGridData = [];
                }

                let dataGrid = this.operationCodeAuditGrid().getGridInstance();
                dataGrid.refresh();
                dataGrid.repaint();
            }
        } );
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.operationCodeAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeservice.getAuditTrailListGridColumns( this.lang() );
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    disableAuditTrail() {
        return this.objectIsNullOrEmpty(this.domain.currentSelectedOperationRecord);
    }

    deleteOperationCode() {
        this.domain.currentSelectedOperationRecord.rstatus = "I";
        this.deleteOrReactivateOperationCode();
    }

    deleteOrReactivateOperationCode() {
        this.prepareOperationCodeBeforeSaving();
        let params = {
            "isOperationCodeDetailUpdated":   true,
            "isOpCodeToSkillLevelRelUpdated": false,
            "isOpCodeToDefectCodeRelUpdated": false,
            "operationRecord":                this.domain.currentSelectedOperationRecord,
            "opeartionCodeToSkillLevelList":  [],
            "operationCodeToDefectCodeList":  []
        };
        this.angularDataService.saveOrUpdateOperationCodeData(params).pipe(map(response => response.body )).subscribe( data =>{
            if ( data.message == "DUPLICATE_OPERATION_CODE" ) {
                this.warningMessage.set(this.lang()[data.message]);
                showModal("#operationCodeWarningModal");
               // angular.element( "#operationCodeWarningModal" ).modal( "show" );
            } else if ( data.message == "HAS_ACTIVE_ROUTE_CODE_WITH_OPERATION_WARNING" ) {
                const msg = this.getVariMessage(data.message);
                this.warningMessage.set(msg.replace("%1%",  data.concatenatedRouteCode));
                showModal("#operationCodeWarningModal");
                //angular.element( "#operationCodeWarningModal" ).modal( "show" );
            } else {
                if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                    let rowIndex = this.domain.operationCodeGridData.findIndex(row =>
                        this.domain.currentSelectedOperationRecord.goperationPk == row.goperationPk);
                    if ( rowIndex > -1 ) {
                        this.domain.operationCodeGridData.splice( rowIndex, 1 );
                    }
                }
                if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                    let rowIndex = this.domain.currentOperationCodeGridResults.findIndex(row =>
                        this.domain.currentSelectedOperationRecord.goperationPk == row.goperationPk);
                    if ( rowIndex > -1 ) {
                        this.domain.currentOperationCodeGridResults.splice( rowIndex, 1 );
                    }
                }
                this.domain.currentSelectedOperationRecord = {};
                if (this.domain.currentOperationCodeGridResults.length > 0) {
                    this.domain.currentRecordIndex = this.domain.currentRecordIndex > 0 ? this.domain.currentRecordIndex - 1 : 0;
                    this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex]);
                }
                if (this.domain.currentOperationCodeGridResults.length == 0) {
                    this.domain.clearDomain();
                    if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodequery'], {});
                    } else {
                        this.navigate(['/app/operationcode/operationcodequery'], {});
                    }
                } else {
                    if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist'], {});
                    } else {
                        this.navigate(['/app/operationcode/operationcodelist'], {});
                    }
                }
            }
        } );
    }

    prepareOperationCodeBeforeSaving () {
        let fieldsToConvert = [ 'allowEditPieceLevelData' ];
        let record = this.domain.currentSelectedOperationRecord;
        fieldsToConvert.forEach(field => {
            if (typeof record[field] === 'boolean') {
                record[field] = record[field] ? "T" : "F";
            }
        });
        this.domain.currentSelectedOperationRecord = record;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    // MIGRATION: Method inherited from BaseComponentController

    unsubscribeRecord(recordPk: any, notificationService: any, domain: any): void {
        // Implementation for record unsubscription
        // This would typically involve unsubscribing from record-specific notifications
    }

    // MIGRATION: Added missing helper methods
    objectIsNullOrEmpty(obj: any): boolean {
        return !obj || Object.keys(obj).length === 0;
    }

    getVariMessage(messageKey: string): string {
        return this.lang() && this.lang() && this.lang()[messageKey] ? this.lang()[messageKey] : messageKey;
    }

}
