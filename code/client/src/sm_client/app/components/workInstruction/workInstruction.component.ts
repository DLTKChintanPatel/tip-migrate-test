import { Router, RouterModule } from '@angular/router';
'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { NavigationService } from '../../services/navigation.service';
import {WorkInstructionCommonController} from "./workInstructionCommon.controller"
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChangeEventMassUpdateDTO, WorkInstructionDomain } from "./workInstruction.domain";
import { workInstructionService } from "./workInstruction.service";
import { NotificationService } from "../../common/notification/notification.service"
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { RouteCodeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component"
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component"
import { MassUpdateRouteController } from './workInstructionModals/massUpdateRoute/massUpdateRoute.component';
import { MassUpdateWorkOrderController } from './workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { StepOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { TipDownloadFileComponent} from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { GPlanningApprovalTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gPlanningApprovalTypeListRequestDTO.model";
import { WorkInstChangeEventResponseDTO } from "src/sm_client/app/common/dataservice/dto/WorkInstChangeEventResponseDTO.model";
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import lodash, { cloneDeep } from 'lodash';
import { map } from 'rxjs/operators';
import { firstValueFrom } from '../../utils/observableUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, removeFontOnPasteFromHtml, setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipZoomMemoFormComponent, ZoomElementDataType } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { getAdditionalDmWhereUsedData } from '../../utils/tipUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { RouteCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { StepOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module';
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@Component({
	selector: 'work-instruction',
    templateUrl: './workInstruction.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        RouterOutlet,
        RouterLink,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        PartNumberFindFormModule,
        PartNumberFindFormComponent,
        RouteCodeFindFormModule,
        WorkOrderFindFormModule,
        StepOrderFindFormModule,
        TipDownloadFileModule,
        TipZoomMemoFormModule,
        MassUpdateRouteController,
        MassUpdateWorkOrderController,
        TipAttachmentBarComponent
    ]
  })
export class WorkInstructionController extends WorkInstructionCommonController implements OnInit, OnDestroy, AfterViewInit{

    workOrderMRUValues: any;
    routeCodeMRUValues: any;
    partNumberMRUValues: any;
    planApprovalTypes: GPlanningApprovalTypeListRequestDTO | undefined[] | string[];
    messageDialogBoxService: any;
    travelerReportSelectedSteps: WorkInstChangeEventResponseDTO | undefined[];
    opGridData: any;
    pnQueryRouteCode: string;
    pnData: GItemMaster;
    queryData: any;
    dataObject: DataObject;
    changeEventMassUpdateData: ChangeEventMassUpdateDTO;
    approvalTypeChanged: boolean;
    opGridContainer: string;
    sfeOperationsGenericName: string;
    travelerReportGridConfig: any;
    travelerReportGridHelper: GridHelper;
    printOneReportForEachSerial: boolean;
    isChangeCommentsEdited: boolean;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(RouteCodeFindFormComponent) routeCodeFindFormComponent : RouteCodeFindFormComponent;
    @ViewChild(StepOrderFindFormComponent) stepOrderFindFormComponent : StepOrderFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent : TipDownloadFileComponent;
    @ViewChild(MassUpdateRouteController) massUpdateRouteComponent : MassUpdateRouteController;
    @ViewChild(MassUpdateWorkOrderController) massUpdateWorkOrderComponent : MassUpdateWorkOrderController;
    @ViewChild('travelerReportGrid') travelerReportGrid : GridComponent;
    @ViewChild("changeCommentsContainer") changeCommentsContainerComponent: DxHtmlEditorComponent;
    @ViewChild('changeCommentsAttachment') changeCommentsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild(TipZoomMemoFormComponent) changeCommentsZoomMemoForm: TipZoomMemoFormComponent;

    constructor(public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super( 'workInstruction', domain, tipSharedService, workInstructionService, notificationService, router );
    }


    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngAfterViewInit(): void {
        this.initChangeCommentsAttachBar();
        this.setChangeCommentsEditorConfig();
    }

    ngOnDestroy(): void {
        this.unlockAndResetState(undefined, true);
        super.onDestroy();
    }

    onConstructor(): void {
        // this.domain = workinstructiondomain;
        //this.workInstructionService = workInstructionService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.workOrderMRUValues = [];
        this.routeCodeMRUValues = [];
        this.partNumberMRUValues = [];
        this.planApprovalTypes = [];
        this.travelerReportSelectedSteps = [];

        if ( !this.domain.workInstructions ) {
            this.domain.workInstructions = {
                header: {},
                selectedWo:{},
            };
            this.clearSpecificInstructionDomain();
        }

        if (this.objectIsEmpty(this.domain.ipSetup) || !this.tipSharedService.navigationService.getCurrentState().name.includes('workinstruction')) {
            this.getIpSetup();
        }

        this.activate();

        var self = this;
        this.subscribeToEventQueueService(this.domain, 'OPERATION_CHANGED', () => {
            self.activate();
        } );
        

        this.subscribeToEventQueueService(this.domain, 'RESET_ALL_DIRTY_FLAGS', () => {
            self.isChangeCommentsEdited = false;
        });

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/workinstruction")) {
            this.getSfeSetup();
        }

        // set moduleSetup parameter
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        this.workInstructionService.getSFEPwAdmin(params)
            .subscribe(data => {
                if (this.isNullOrEmpty(data.message)) {
                    this.domain.moduleSetupCanEdit = data.sfePwAdmin.alwEditWorkOrder === 'T' ? true : false;
                }
            });

        if (this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822 && this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType == 'E') {
            this.domain.screenIsViewOnly = false;
        } else {
            this.domain.screenIsViewOnly = true;
        }
        this.validateUnAuthorizedAccess("SFEfrmSfeWorkInstructions822");
    }

    activate () {
        this.workOrderMRUValues = this.angularDataService.getMRUList( 'workOrderMRU' );
        this.routeCodeMRUValues = this.angularDataService.getMRUList( 'routeCodeMRU' );
        this.partNumberMRUValues = this.angularDataService.getMRUList( 'partNumberMRU' );
        this.angularDataService.getPlanningApprovalTypeList({
            "businessUnit": this.userData.businessUnit,
            "active":       true
        }).pipe(map(res => res.body))
            .subscribe(data => {
                this.planApprovalTypes = [''].concat(data.approvalList.map(approval => approval.planningApprovalType).sort());
            });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.workInstructionService.getSFEPwAdmin(params)
            .subscribe(data => {
                if (this.isNullOrEmpty(data.message)) {
                    this.domain.sfeSetup.sfePwAdmin = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    setHeader () {
        // this.domain.workInstructions.header = {};
        switch ( this.domain.workInstructions.queryType ) {
            case "routing":
                if ( this.domain.workInstructions.selectedRouting ) {
                    this.domain.workInstructions.header.routeCode = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routeCode);
                    this.domain.workInstructions.header.partRevision = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.partRevision);
                    this.domain.workInstructions.header.partNumber = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.partNumber);
                    this.domain.workInstructions.header.routingNumber = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routeNumber);
                    this.domain.workInstructions.header.routingSequenceId = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routingSequenceId);
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions.selectedWo ) {
                    this.populateHeaderForWorkOrderType();
                    this.domain.planningApprovalType = this.domain.workInstructions.selectedWo.woPlanningApprovalType ? lodash.cloneDeep(this.domain.workInstructions.selectedWo.woPlanningApprovalType) : lodash.cloneDeep(this.domain.workInstructions.selectedWo.planningApprovalType);
                }
                break;
            default:
                $log.info( "We somehow have not picked a queryType.");
                break;
        }
    }

    navigateToListTab () {
        this.navigate(['/app/workinstruction/workinstructionlist'], {});
    }

    navigateToOpStepTab () {
        // this.router.navigate(['/app/workinstruction/workinstructionsteprelation']);
        this.navigateWithReload('/app/workinstruction/workinstructionsteprelation', {});
    }

    openWorkOrderFindForm () {
        if ( this.domain.workInstructions.queryType == 'workOrder' ) {
            showModal( '#WorkOrderFind' );
            this.workOrderFindFormComponent.showFindForm();
        }
    }

    openRouteCodeFindForm () {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            showModal( "#routeCodeQuery" );
            this.routeCodeFindFormComponent.showFindForm();
        }
    }

    openPartNumberFindForm (routeCode?: string, pnData?: GItemMaster) {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            this.pnData = {};
            if (routeCode) {
                this.pnQueryRouteCode = routeCode;
                this.pnData = pnData;
            }
            this.partNumberFindFormComponent.showFindForm(false);
        }
    }

    selectWorkOrderFind ( row ) {
        hideModal( '#WorkOrderFind' );
        if ( row ) {
            this.domain.workInstructions.header.workOrder = row.workOrder;
        }
    }

    routeCodeFindFormGridClickOK ( row ) {
        hideModal( "#routeCodeQuery" );
        if ( row ) {
            this.domain.workInstructions.selectedRouting.routeCode = row.routeCode;
            this.setHeader();
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        hideModal( '#partNumberQuery' );
        if ( rows && rows.length > 0 ) {
            this.domain.workInstructions.selectedRouting.partNumber = rows[0].partNumber;
            this.domain.workInstructions.selectedRouting.partRevision = rows[0].partRevision;
            this.setHeader();
        }
    }

    clear ( type ) {
        this.queryData = [];
        this.dataObject = {};
        this.domain.workInstructions = {
            header: {},
            selectedWo:{},
        };
        this.domain.workInstructions.queryType = type;
        this.domain.dispatchEvent( 'WORK_INSTRUCTIONS_CLEARED' );
    }

    refresh ( type ) {
        if (this.domain.wiLockState.lockedWorkOrder !== '' || this.domain.wiLockState.lockedByOther ||
            this.domain.wiSpecInstLockState.lockedSn > 0 || this.domain.wiSpecInstLockState.lockedByOther) {
            this.tipSharedService.messageDialogBoxService.show(
                'Cannot refresh while record is locked.',
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
            return;
        }

        let header = {
            "routeCode":         lodash.cloneDeep( this.domain.workInstructions.header.routeCode ),
            "workOrder":         lodash.cloneDeep( this.domain.workInstructions.header.workOrder ),
            "partNumber":        lodash.cloneDeep( this.domain.workInstructions.header.partNumber ),
            "partRevision":      lodash.cloneDeep( this.domain.workInstructions.header.partRevision ),
            "routingSequenceId": lodash.cloneDeep( this.domain.workInstructions.header.routingSequenceId ),
            "routeNumber":       lodash.cloneDeep( this.domain.workInstructions.header.routingNumber ),
            "businessUnit": ''
        };
        this.queryData = [];
        this.dataObject = {};

        this.domain.workInstructions.queryType = type;
        this.domain.workInstructions.header = header;

        if ( type == "workOrder" ) {
            this.populateHeaderForWorkOrderType();
            this.domain.workInstructions.header.manufacturingPlanRequired = this.domain.workInstructions.selectedWo.manufacturingPlanRequired;
            this.domain.workInstructions.header.planApprovalStatus = this.domain.workInstructions.selectedWo.planApprovalStatus;
            this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
        } else if (this.domain.workInstructions.selectedRouting) {
            this.domain.workInstructions.selectedRouting.routingSequenceId = this.domain.workInstructions.header.routingSequenceId;
        }
        header.businessUnit = this.userData.businessUnit;
        if (type == "routing") {
            let getRoutingStepRelationPromise = this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting);
            Promise.all([ getRoutingStepRelationPromise ]).then(() => {
                this.navigateToSpecificInstructionTab();
            });
        } else {
            let getWoStepRelationPromise = this.getWoStepRelation(this.domain.workInstructions.selectedWo);
            Promise.all([ getWoStepRelationPromise ]).then(() => {
                this.navigateToSpecificInstructionTab();
            });
        }
    }

    // Mass Update
    massUpdate() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            this.massUpdateWorkOrderComponent.showFindForm(this.domain.workInstructions.specificInstructionsHeader, this.changeEventMassUpdateData);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            this.routeCodeFindFormComponent.showFindForm(false, true);
        }
    }

    routeCodeFindFormGridMultipleClickOK(data) {
        this.massUpdateRouteComponent.showFindForm(this.domain.workInstructions.specificInstructionsHeader, data);
    }

    isBlankField(field) {
        return this.isNullOrEmpty(field) || field == undefined || field == 'N/A';
    }

    massUpdateAllowed() {
        let flag = false;
        if (this.tipSharedService.navigationService.getCurrentState().name.includes('/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions') || this.tipSharedService.navigationService.getCurrentState().name.includes('/app/workinstruction/workordersteprelation/workorderstepspecificinstructions')) {
            if (!this.objectIsEmpty(this.domain.workInstructions.specificInstructionsHeader) &&
                !this.domain.workInstructions.recordEdited &&
                this.domain.accessType == 'E'
            ) {
                if (this.domain.workInstructions.queryType == 'workOrder' &&
                    !this.isBlankField(this.domain.workInstructions.specificInstructionsHeader.workOrder)) {
                    flag = true;
                } else if (this.domain.workInstructions.queryType == 'routing' &&
                    !this.isBlankField(this.domain.workInstructions.specificInstructionsHeader.routeCode)) {
                    flag = true;
                }
            }
            if (!this.objectIsEmpty(this.domain.workInstructions.header)
                    && (this.domain.workInstructions.header.approvalStatus == 'NEW'
                    || this.domain.workInstructions.header.planNumber != 0)) {
                flag = false;
            }
            // Mass update during Change event
            if (this.domain.workInstructions.selectedWo &&
                this.domain.workInstructions.queryType == 'workOrder' &&
                this.domain.workInstructions.selectedWo.planNumber != 0 &&
                this.domain.workInstructions.selectedWo.planApprovalStatus == "NEW" &&
                this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "T" &&
                this.domain.workInstructions.selectedWo.changeEventParentWorkOrder == null) {
                this.changeEventMassUpdateData = {
                    "workOrder":         this.domain.workInstructions.selectedWo.workOrder,
                    "planNumber":        this.domain.workInstructions.selectedWo.planNumber,
                    "planRevision":      this.domain.workInstructions.selectedWo.planRevision,
                    "woMaxStepOrder":    this.domain.woMaxStepOrder,
                    "woMaxStepOrderSub": this.domain.woMaxStepOrderSub
                };
            } else {
                this.changeEventMassUpdateData = null;
            }
            if (this.changeEventMassUpdateData) {
                flag = true;
            }
        }
        return flag;
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.header.approvalStatus = status;
        // if (status === "NEW") {
        //     this.domain.planningApprovalType = "TEST";
        // }
        if (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex].planApprovalStatus =  status;
            this.domain.workInstructions.selectedWo.planApprovalStatus =  status;
        }
    }

    changeEventDisabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.planApprovalStatus == "APPROVED")) {
            disabled = false;
        }
        return disabled;
    }

    changeEvent() {
        let warningMessage = this.lang().DO_YOU_WISH_TO_INIT_CHANGE_EVENT;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(async response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!await this.verifyLockAndProceed()) return;
                    if (this.domain.workInstructions.header.planNumber == 0 && isNullOrEmpty(this.domain.planningApprovalType)) {
                        this.domain.planningApprovalTypeForChangeEvent = null;
                        showModal("#planApprovalTypeSelectModal");
                    } else {
                        this.initChangeEvent();
                    }
                }
            });
    }

    cancelChangeEventDisabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.planApprovalStatus == "NEW") && !this.hasChangeEventParent()) {
            disabled = false;
        }
        return disabled;
    }

    cancelChangeEvent () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT');
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(async response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (!await this.verifyLockAndProceed()) return;
                let params = {
                    "planItem":     "WORK ORDER",
                    "planNumber":   this.domain.workInstructions.selectedWo.planNumber,
                    "planRevision": this.domain.workInstructions.selectedWo.planRevision,
                    "itemValue":    this.domain.workInstructions.selectedWo.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.angularDataService.cancelChangeEvent(params).pipe(map(res => res.body)).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let fields : string[] = [];
                        for (let field in data.workOrder) {
                            fields.push(field);
                        }
                        for (let field of fields) {
                            if (field != "holdStepOrder" && field != "holdStepOrderSub" && data.workOrder[field] === null) {
                                delete data.workOrder[field];
                            }
                        }
                        this.handleUpdatedWorkOrders(data.approvedWorkOrders);
                        lodash.merge(this.domain.workInstructions.selectedWo, data.workOrder);
                        this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                        this.getWoStepRelation(this.domain.workInstructions.selectedWo, true);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions.selectedWo);
                        this.setHeader();
                        this.domain.screenIsViewOnly = false;
                        if(this.domain.workInstructions.specificInstructionsIndex !== null && this.domain.workInstructions.specificInstructionList.length > 0){
                            this.domain.workInstructions.specificInstructions = this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex];
                            this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
                        }
                        this.isChangeCommentsEdited = false;
                        this.unlockAndResetState();
                        this.sendNotificationWithValue(0, this.domain.workInstructions.selectedWo?.workOrder, this.domain.wiLockModuleCode);
                        this.getInstructionText().then(()=>{
                            this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                        });
                    }
                });
            }
        });
    }

    getInstructionText() {
        if (this.domain.workInstructions.specificInstructions && this.domain.workInstructions.specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions.specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions.specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return firstValueFrom(this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))).then(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            this.domain.workInstructions.recordEdited = false;
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.specificInstructionsText = data.memoHtml;
                            this.domain.workInstructions.specificInstructionsHeaderText = lodash.cloneDeep(this.domain.workInstructions.specificInstructionsText);
                        }
                    });
            } else {
                this.domain.workInstructions.recordEdited = false;
                this.domain.workInstructions.specificInstructionsText = "";
                this.domain.workInstructions.specificInstructionsHeaderText = "";
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    initChangeEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions.selectedWo
        };
        this.angularDataService.workInstChangeEvent( params ).pipe(map(res => res.body))
            .subscribe( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    this.domain.workInstructions.selectedWo = data.workOrder;
                    this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                    this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                    this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                    this.getWoStepRelation(this.domain.workInstructions.selectedWo, true);
                    this.setHeader();
                    this.domain.screenIsViewOnly = false;
                    this.sendNotificationWithValue(0, this.domain.workInstructions.selectedWo?.workOrder, this.domain.wiLockModuleCode);
                    if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata")) {
                        this.navigate(['/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist'], {});
                    } else {
                        this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                    }
                }
            } );
    }

    cancelEventEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")) {
            disabled = false;
        }
        return disabled;
    }

    cancelEvent() {
        let warningMessage = this.lang().DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.initCancelEvent();
                }
            });
    }

    initCancelEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions.selectedWo
        };
        this.angularDataService.workInstCancelEvent( params ).pipe(map(res => res.body))
            .subscribe( data => {
                data = data.data;
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    if (data.workOrder) {
                        this.domain.workInstructions.selectedWo = data.workOrder;
                        this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                        this.getWoStepRelation(this.domain.workInstructions.selectedWo);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions.selectedWo);
                        this.setHeader();
                        this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                    }
                }
            } );
    }

    changeReportEnabled() {
        let disabled = true;
        if (this.domain.workInstructions.queryType != 'routing' && (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.changeEventNum > 0)) {
            disabled = false;
        }
        return disabled;
    }

    changeReport() {
        // this.changeEventReportNumList = [];
        // for (var i = 0;i <= this.domain.workInstructions.selectedWo.changeEventNum; i++) {
        //     this.changeEventReportNumList.push(i);
        // }
        // this.changeEventReportNum = lodash.cloneDeep(this.domain.workInstructions.selectedWo.changeEventNum);

        this.opGridContainer = 'sfeOperationsGridContainer';
        this.sfeOperationsGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.opGridData = [];
        this.travelerReportGridHelper = new GridHelper(this.angularDataService, this.opGridContainer, this.sfeOperationsGenericName, this.travelerReportGrid.getGridInstance());
        this.travelerReportGridConfig = this.getTravelerReportGridConfig(this);
        this.getChangeInstReportData();
        showModal( '#travelerReportModal' );
    }

    getTravelerReportGridConfig(self) {
        let travelerReportGridConfig = GridComponent.getGridDefaultConfig(this.opGridContainer);   //Load default config from Grid Component
        travelerReportGridConfig.filterRow  = {
            "applyFilter": 'auto',
            "visible":     true
        };
        travelerReportGridConfig.columns =  [
            {
                "alignment":      'center',
                "dataField":      'operationStatus',
                "caption":        this.lang().OPERATION_STATUS,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if ((options.data.openNcCount == 0) && (options.data.closedNcCount > 0)) {
                        cellElement.addClass('tip-purple-background');
                    } else if ((options.data.openNcCount + options.data.closedNcCount) > 0 ) {
                        cellElement.addClass('tip-red-background');
                    } else if (options.data.operationStatus == "W" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        cellElement.addClass('tip-light-blue-background');
                    } else if (options.data.operationStatus == "C" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        cellElement.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S" && ((options.data.openNcCount + options.data.closedNcCount) == 0 )) {
                        cellElement.addClass('tip-yellow-background');
                    } else if (options.data.operationStatus == "S" && (options.data.openFailchainNcCount > 0 )) {
                        cellElement.addClass('tip-orange-background');
                    }

                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                },
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrder',
                "dataType":       "number",
                "caption":        self.lang().STEP_ORDER,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.stepOrder ? options.data.stepOrder : null;
                }
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrderSub',
                "dataType":       "number",
                "caption":        self.lang().SUB_STEP_ORDER,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.stepOrderSub ? options.data.stepOrderSub : null;
                }
            },
            {
                "alignment":      'center',
                "dataField":      'stepOrderDesc',
                "caption":        self.lang().STEP_ORDER_DESC,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.stepOrderDesc ? options.data.stepOrderDesc : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'operationCode',
                "caption":        self.lang().OPERATION_CODE,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.operationCode ? options.data.operationCode : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'altOperation',
                "caption":        self.lang().OPERATION_METHOD,
                "allowFiltering": false,
                "cellTemplate":   function (container, options) {
                    let cellElement = $(container);
                    if (options.data.rstatus == "I") {
                        cellElement.addClass('strike');
                    }
                    cellElement[0].innerText = options.data.altOperation ? options.data.altOperation : "";
                }
            },
            {
                "alignment":      'center',
                "dataField":      'changeEventNum',
                "dataType":       "number",
                "caption":        this.lang().CHANGE_EVENT,
                "allowFiltering": true
            }
        ];
        travelerReportGridConfig.height = 400;
        //travelerReportGridConfig['width'] = 600;
        // travelerReportGridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        travelerReportGridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.travelerReportSelectedSteps = e.selectedRowsData;
        };
        travelerReportGridConfig.selection = {
            "mode": 'multiple'
        };
        travelerReportGridConfig.stateStoring = this.travelerReportGridHelper.initGridStateStoring();

        return travelerReportGridConfig;
    }

    getChangeInstReportData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "workOrder":    this.domain.workInstructions.selectedWo.workOrder
        };
        this.angularDataService.getWorkInstructionChangeEvents( params ).pipe(map(res => res.body)).subscribe( data => {
            $log.info( 'workInstruction: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.opGridData = data.opSteps;
                // let dataGrid = getGridInstance(this.opGridContainer);
                // dataGrid.selectAll();
            }
        } );
    }

    processTravelerReport() {

        let dataGrid = this.travelerReportGrid.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        if (rows && rows.length > 0) {
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'workInstructionChangeEventReport', fields: this.prepParamsForReport()});
        } else {
            this.messageDialogBoxService.show("MUST_SELECT_A_ROW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return;
    }

    cancelTravelerReport() {
        showModal('#travelerReportModal');
    }

    prepParamsForReport () {
        let params: WorkOrderQueryRequestDTO = {};
        params.workOrder = this.domain.workInstructions.selectedWo.workOrder ? this.domain.workInstructions.selectedWo.workOrder : "";
        params.businessUnit = this.domain.workInstructions.selectedWo.businessUnit;
        params.partNumber = this.domain.workInstructions.selectedWo.partNumber ? this.domain.workInstructions.selectedWo.partNumber : "";
        params.partRevision = this.domain.workInstructions.selectedWo.partRevision ? this.domain.workInstructions.selectedWo.partRevision : "";
        params.project = this.domain.workInstructions.selectedWo.project ? this.domain.workInstructions.selectedWo.project : "";
        params.workCenter = this.domain.workInstructions.selectedWo.workCenter ? this.domain.workInstructions.selectedWo.workCenter : "";
        params.printOneReportForEachSerial = this.printOneReportForEachSerial ? this.printOneReportForEachSerial : false;
        params.workOrderTemplateUsed = this.domain.workInstructions.selectedWo.workOrderTemplateUsed ? this.domain.workInstructions.selectedWo.workOrderTemplateUsed : "";  // TFS-2506375: Renamed from woRoutingTemplate
        params.selectedWorkOrderSteps = this.getSelectedWorkOrderSteps();
        params.changeEventNum = this.domain.workInstructions.selectedWo.changeEventNum;
        params.allStepCount = this.opGridData.length;
        return params;
    }

    getSelectedWorkOrderSteps() {
        let dataGrid = this.travelerReportGrid.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        let workOrderStepsString = JSON.stringify(rows);
        return workOrderStepsString;
    }

    planApprovalTypeChanged() {
        this.acquireLockAndMarkDirty(
            'Plan Approval Type',
            () => this.isChangeCommentsEdited,
            (value) => { this.isChangeCommentsEdited = value; },
            () => this.isChangeCommentsDisabled()
        );
        this.approvalTypeChanged = true;
    }

    planApprovalTypeSave() {
        //auto saving aplan approval type
        if (this.approvalTypeChanged) {
            this.domain.workInstructions.selectedWo.planningApprovalType = this.domain.planningApprovalType == '' ? null : lodash.cloneDeep(this.domain.planningApprovalType);
            let params = {
                "businessUnit": this.userData.businessUnit,
                "qryResult":    this.domain.workInstructions.selectedWo
            };
            this.angularDataService.workOrderPlanApprovalUpdate( params ).pipe(map(res => res.body))
                .subscribe( data => {
                    data = data.data;
                    $log.info( 'workInstruction: ', data );
                    if ( data && data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                    } else {
                        this.releaseLockAndMarkClean(
                            'Plan Approval Type',
                            () => this.isChangeCommentsEdited,
                            (value) => { this.isChangeCommentsEdited = value; }
                        );
                        this.approvalTypeChanged = false;
                    }
                } );
        }
    }

    getIpSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.angularDataService.getIpSetup().pipe(map(res => res.body))
            .subscribe( data => {
                $log.info( 'Get Ip Setup: ', data );
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.domain.ipSetup = data.ipSetup;
                }
            } );
    }

    hasChangeEventParent() {
        return this.domain.workInstructions &&
               this.domain.workInstructions.selectedWo &&
               !this.isNullOrEmpty(this.domain.workInstructions.selectedWo.changeEventParentWorkOrder);
    }

    setWorkOrderMaxStepAndSubStep(opStepsList) {
        this.domain.woMaxStepOrder = 0;
        this.domain.woMaxStepOrderSub = 0;
        if (opStepsList && opStepsList.length > 0) {
            let tmpOpStepsList = lodash.cloneDeep(opStepsList);
            tmpOpStepsList.sort((a, b) => {
                if (a.stepOrder == b.stepOrder) {
                    return a.stepOrderSub > b.stepOrderSub ? -1 : 1;
                } else {
                    return a.stepOrder > b.stepOrder ? -1 : 1;
                }
            });
            let opStep = tmpOpStepsList.find(item => item.operationStatus != 'W' && item.operationStatus != 'A');
            if (opStep) {
                this.domain.woMaxStepOrder = opStep.stepOrder;
                this.domain.woMaxStepOrderSub = opStep.stepOrderSub;
            }
        }
    }

    updateHoldStep(stepOrder, stepOrderSub) {
        let params = {
            "workOrder":        this.getCurrentWorkOrderCode(),
            "businessUnit":     this.userData.businessUnit,
            "holdStepOrder":    stepOrder,
            "holdStepOrderSub": stepOrderSub
        };

        this.angularDataService.updateWorkOrderHoldStep(params)
            .pipe(map(res => res.body))
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.handleUpdatedWorkOrders(data.updatedWorkOrderList);
                    this.updateCurrentWorkOrderData(data.workOrder);
                    this.sendNotificationWithValue(0, this.getCurrentWorkOrderCode(), this.domain.wiLockModuleCode);
                }
            });
    }

    updateWorkOrderData(targetWorkOrderObj, sourceWorkOrderObj) {
        if (targetWorkOrderObj && sourceWorkOrderObj) {
            let keysToUpdate = [ "holdStepOrder", "holdStepOrderSub", "auditTrailRevision", "workOrderRevision", "whoModifiedRouting", "dateModifiedRouting", "planApprovalStatus", "changeEventParentWorkOrder", "changeEventNum" ];
            let nullAllowed = new Set([ "holdStepOrder", "holdStepOrderSub", "changeEventParentWorkOrder" ]);
            keysToUpdate
                .filter(key => sourceWorkOrderObj[key] != null || nullAllowed.has(key))
                .forEach(key => targetWorkOrderObj[key] = sourceWorkOrderObj[key]);
        }
    }

    handleUpdatedWorkOrders(updatedWorkOrderList) { // this function has also been passed to mass update directive
        if (updatedWorkOrderList) {
            updatedWorkOrderList.forEach(wo => {
                let woInList = this.domain.workInstructions.workOrderList.find(r => r.workOrder == wo.workOrder);
                this.updateWorkOrderData(woInList, wo);
            });
        }
    }

    updateCurrentWorkOrderData(workOrderObj) {
        let selectedWo = lodash.get(this, "domain.workInstructions.selectedWo", null);
        if (selectedWo) {
            this.updateWorkOrderData(selectedWo, workOrderObj);
            // TODO: set extra fields, broadcast,
            this.getWoStepRelation(selectedWo);
            this.getWorkOrderSpecificInstructionList(selectedWo);
            this.setHeader();
            this.domain.dispatchEvent("UPDATE_WORK_ORDER_SELECTION");
        }
    }

    getCurrentWorkOrderCode() {
        return lodash.get(this, "domain.workInstructions.selectedWo.workOrder", null);
    }

    getCurrentApprovalStatus() {
        return lodash.get(this, "domain.workInstructions.selectedWo.planApprovalStatus", null);
    }

    openStepOrderFindForm() {
        this.stepOrderFindFormComponent.showFindForm(this.getCurrentWorkOrderCode(), '', null, false, true);
    }

    stepOrderFindFormGridClickOK(selectedRows) {
        let holdStep = selectedRows[0];
        if (holdStep &&
            (holdStep.stepOrder != this.domain.workInstructions.selectedWo.holdStepOrder ||
                holdStep.stepOrderSub != this.domain.workInstructions.selectedWo.holdStepOrderSub)) {
            this.updateHoldStep(holdStep.stepOrder, holdStep.stepOrderSub);
        }
    }

    isHoldStepEditable() {
        return (!this.domain.screenIsViewOnly) && this.getCurrentApprovalStatus() == "NEW" && !this.domain.recordEdited && !lodash.get(this, "domain.workInstructions.selectedWo.changeEventParentWorkOrder", null) && !this.domain.wiLockState.lockedByOther;
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    handleTabNavigation(event: Event, targetState?: string): void {
        event.preventDefault();
        event.stopPropagation();
        const currentState = this.tipSharedService.navigationService.getCurrentState().name;
        const isOnStepOrderPage = currentState.includes('workordersteprelation') ||
                                  currentState.includes('workinstructionsteprelation');

        if (isOnStepOrderPage && this.isStepOrderOrSpecificInstructionsDirty()) {
            return;
        }
        if (targetState) {
            this.navigate([targetState], {});
        }
    }

    headerPartNumberChanged() {
        let params = {
            "partNumber":   this.domain.workInstructions.header.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.workInstructionService.getPartNumberList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.gItemMasterList && data.gItemMasterList.length > 0) {
                this.domain.workInstructions.header.partRevision = data.gItemMasterList[0].partRevision;
            }
        });
    }

    populateHeaderForWorkOrderType() {
        this.domain.workInstructions.header.workOrder = lodash.cloneDeep(this.domain.workInstructions.selectedWo.workOrder);
        this.domain.workInstructions.header.partNumber = lodash.cloneDeep(this.domain.workInstructions.selectedWo.partNumber);
        this.domain.workInstructions.header.partRevision = lodash.cloneDeep(this.domain.workInstructions.selectedWo.partRevision);
        this.domain.workInstructions.header.planNumber = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planNumber);
        this.domain.workInstructions.header.planRevision = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planRevision);
        this.domain.workInstructions.header.approvalStatus = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planApprovalStatus);
        this.domain.workInstructions.header.changeEventNum = lodash.cloneDeep(this.domain.workInstructions.selectedWo.changeEventNum);
        this.domain.workInstructions.header.holdStepOrder = lodash.cloneDeep(this.domain.workInstructions.selectedWo.holdStepOrder);
        this.domain.workInstructions.header.holdStepOrderSub = lodash.cloneDeep(this.domain.workInstructions.selectedWo.holdStepOrderSub);
        this.populateChangeComments();
    }

    planApprovalTypeDisabled() {
        return this.cancelChangeEventDisabled() || this.domain.sfeSetup.sfePwAdmin.alwEditApprType == 'F';
    }

    openZoomMemoFormChangeComments(): void {
        let zoomElement: ZoomElementDataType = {
            "id":            "changeCommentsText",
            "isReadOnly":    this.isChangeCommentsDisabled(),
            "dataSource":    this.domain.workInstructions.header,
            "bindValue":     "changeCommentsText",
            "ngChangeEvent": this.updateChangeComments.bind(this)
        };
        this.changeCommentsZoomMemoForm.openZoomMemoForm(zoomElement);
    }

    initChangeCommentsAttachBar(): void {
        let attachGrp: number = this.domain.workInstructions.header.attachGrpChangeComments;
        this.domain.changeCommentsAttachSettings = {
            "isViewOnly":          this.isChangeCommentsDisabled(),
            "moduleType":          'G',
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       attachGrp ? attachGrp : 0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.domain.changeCommentsAttachSettings);
    }

    setChangeCommentsEditorConfig(): void {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 70;
        editorConfig.toolbar = null;
        editorConfig.onFocusIn = (e) => {
            self.updateChangeComments();
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.changeCommentsContainerComponent, editorConfig);
    }

    saveChangeComments(): void {
        if (this.isChangeCommentsEdited) {
            this.copyWorOrder(this.domain.workInstructions.header, this.domain.workInstructions.selectedWo)
            let params: any = {
                "businessUnit": this.userData.businessUnit,
                "qryResult":    this.domain.workInstructions.selectedWo
            };
            this.angularDataService.workOrderChangeCommentsSaveOrUpdate( params ).pipe(map(res => res.body))
                .subscribe( data => {
                    if ( data && data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                    } else {
                        this.releaseLockAndMarkClean(
                            'Change Comments',
                            () => this.isChangeCommentsEdited,
                            (value) => { this.isChangeCommentsEdited = value; }
                        );
                        this.domain.workInstructions.selectedWo = data.workOrder;
                        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
                        this.updateDmWhereUsedList();
                        this.setHeader();
                        this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                    }
                } );
        }
    }

    cancelChangeComments(): void {
        this.copyWorOrder(this.domain.workInstructions.selectedWo, this.domain.workInstructions.header);
        this.initChangeCommentsAttachBar();
        this.releaseLockAndMarkClean(
            'Change Comments',
            () => this.isChangeCommentsEdited,
            (value) => { this.isChangeCommentsEdited = value; }
        );
    }

    copyWorOrder(fromWo: any, toWo: any) {
        toWo.changeCommentsText = fromWo.changeCommentsText ? cloneDeep(fromWo.changeCommentsText) : '';
        toWo.changeCommentsMtsn = fromWo.changeCommentsMtsn ? cloneDeep(fromWo.changeCommentsMtsn) : 0;
        toWo.attachGrpChangeComments = fromWo.attachGrpChangeComments ? cloneDeep(fromWo.attachGrpChangeComments) : 0;
    }

    updateChangeComments(): void {
        this.acquireLockAndMarkDirty(
            'Change Comments',
            () => this.isChangeCommentsEdited,
            (value) => { this.isChangeCommentsEdited = value; },
            () => this.isChangeCommentsDisabled()
        );
    }

    saveChangeCommentsAttachments(attachmentGrp: number): void {
        this.domain.workInstructions.header.attachGrpChangeComments = attachmentGrp ? attachmentGrp : 0;
        this.acquireLockAndMarkDirty(
            'Change Comments Attachments',
            () => this.isChangeCommentsEdited,
            (value) => { this.isChangeCommentsEdited = value; },
            () => this.isChangeCommentsDisabled()
        );
    }

    isCommentsSaveCancelButtonDisabled(): boolean {
        return this.isChangeCommentsDisabled() || !this.isChangeCommentsEdited;
    }

    updateDmWhereUsedList(): void {
        let selectedWo: any = this.domain.workInstructions.selectedWo;
        // Get current settings by calling the signal function
        const currentSettings = this.changeCommentsAttachmentComponent.settings();

        // Update the local settings object (source) instead of attachment bar's input signal
        this.domain.changeCommentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: selectedWo.attachGrpChangeComments,
            whereUsedModule: "WO",
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(
                null, selectedWo.partNumber, null, "W/O Change Comments", selectedWo.workOrder
            )
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.domain.changeCommentsAttachSettings],
            this.changeCommentsAttachmentComponent.attachmentService,
            this.changeCommentsAttachmentComponent.lang()
        );
    }

    changeEventPlanApprovalOk(): void {
        this.domain.workInstructions.selectedWo.woPlanningApprovalType = this.domain.planningApprovalTypeForChangeEvent;
        this.domain.planningApprovalType = this.domain.planningApprovalTypeForChangeEvent;
        this.domain.workInstructions.disallowApprove = false;
        this.initChangeEvent();
    }
}

export type DataObject = {
    mdWorkOrder?: string
    mdWOStatus?: string
    mdWOType?: string
    mdPartNumber?: string
    mdPartRevision?: string
    mdSNPatternFormat?: string
    mdDateAddedToSystemFrom?: Date
    mdDateAddedToSystemTo?: Date
    mdSubJobNumber?: string
    mdCustomerNumber?: string
    mdOrderQty?: number
    mdDateCompletionScheduledFrom?: Date
    mdDateCompletionScheduledTo?: Date
    mdContract?: string
    mdWOPriority?: number
    mdWOOffset?: number
    mdPlanner?: string
    mdProject?: string
    mdBOMConfigID?: string
    mdProductGroup?: string
    mdProdSubGroup?: string
    mdAcctClassCode?: string
    mdRepairNum?: string
    mdWorkSupervisor?: string
    mdFracasIdentifier?: string
    mdWareHouse?: string
    mdPartStandardCost?: number
    mdActualCost?: number
    mdTotalIncurCost?: number
    mdTemplateRouteCodeUsed?: string
    mdRoutingTemplateRev?: number
    mdRoutingNum?: number
    mdRoutingRev?: string  // TFS-2506384: Renamed from mdMRPRev to match ROUTING_REVISION
    mdWOTemplateUsed?: string
    mdWOTemplateRev?: number
    mdRoutingType?: string
    mdDateReleasedFrom?: Date
    mdDateReleasedTo?: Date
    mdSerialNumber?: string
    currentSNAssignment?: boolean
    routingReleased?: boolean
    fromHost?: boolean
}
