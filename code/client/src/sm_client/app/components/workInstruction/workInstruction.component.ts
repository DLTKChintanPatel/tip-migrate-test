import { Router } from '@angular/router';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, signal, computed, viewChild, ChangeDetectionStrategy } from "@angular/core";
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
import { MassUpdateRouteController } from 'src/sm_client/app/components/workInstruction/workInstructionModals/massUpdateRoute/massUpdateRoute.component';
import { MassUpdateWorkOrderController } from './workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder.component';//C:\TIPGit\TIP\code\client\src\sm_client\app\components\workInstruction\workInstructionModals\massUpdateWorkOrder\massUpdateWorkOrder.component.ts
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { StepOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { TipDownloadFileComponent} from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { GPlanningApprovalTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gPlanningApprovalTypeListRequestDTO.model";
import { WorkInstChangeEventResponseDTO } from "src/sm_client/app/common/dataservice/dto/WorkInstChangeEventResponseDTO.model";
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import lodash, { cloneDeep } from 'lodash';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipZoomMemoFormComponent, ZoomElementDataType } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular';

@Component({
    selector: 'work-instruction',
    templateUrl: './workInstruction.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        RouterOutlet,
        RouterLink,
        RouterLinkActive,
        DxHtmlEditorModule,
        PartNumberFindFormComponent,
        RouteCodeFindFormComponent,
        WorkOrderFindFormComponent,
        StepOrderFindFormComponent,
        TipZoomMemoFormComponent,
        MassUpdateRouteController,
        MassUpdateWorkOrderController,
        TipAttachmentBarComponent
    ]
  })
export class WorkInstructionController extends WorkInstructionCommonController implements OnInit, OnDestroy, AfterViewInit{

    warningMessage = signal<string>('');

    protected override showWorkInstructionWarning(message: string): void {
        this.warningMessage.set(message);
        showModal('#generalWorkInstructionWarningModal');
    }

    workOrderMRUValues = signal<any[]>([]);
    routeCodeMRUValues = signal<any[]>([]);
    partNumberMRUValues = signal<any[]>([]);
    planApprovalTypes = signal<string[]>([]);
    messageDialogBoxService = signal<any>(null);
    travelerReportSelectedSteps = signal<WorkInstChangeEventResponseDTO[]>([]);
    opGridData = signal<any[]>([]);
    pnQueryRouteCode: string;
    pnData: GItemMaster;
    selectedWoSignal = signal<any>({});
    queryData = signal<any>({});
    dataObject = signal<DataObject>({} as DataObject);
    changeEventMassUpdateData = computed<ChangeEventMassUpdateDTO | null>(() => {
        const selectedWo = this.selectedWoSignal();
        const queryType = this.domain.workInstructions().queryType;

        if (selectedWo &&
            queryType == 'workOrder' &&
            selectedWo.planNumber != 0 &&
            selectedWo.planApprovalStatus == "NEW" &&
            selectedWo.manufacturingPlanRequired == "T" &&
            selectedWo.changeEventParentWorkOrder == null) {
            return {
                workOrder: selectedWo.workOrder,
                planNumber: selectedWo.planNumber,
                planRevision: selectedWo.planRevision,
                woMaxStepOrder: this.domain.woMaxStepOrder(),
                woMaxStepOrderSub: this.domain.woMaxStepOrderSub()
            };
        }
        return null;
    });
    approvalTypeChanged = signal<boolean>(false);
    opGridContainer: string = 'sfeOperationsGridContainer';
    sfeOperationsGenericName: string = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
    travelerReportGridConfig = signal<any>(null);
    travelerReportGridHelper = signal<GridHelper | null>(null);
    printOneReportForEachSerial = signal<boolean>(false);
    isChangeCommentsEdited = signal<boolean>(false);
    workOrderFindFormComponent = viewChild.required<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);
    partNumberFindFormComponent = viewChild.required<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    routeCodeFindFormComponent = viewChild.required<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);
    stepOrderFindFormComponent = viewChild.required<StepOrderFindFormComponent>(StepOrderFindFormComponent);
    tipDownloadFileComponent = viewChild.required<TipDownloadFileComponent>(TipDownloadFileComponent);
    massUpdateRouteComponent = viewChild.required<MassUpdateRouteController>(MassUpdateRouteController);
    massUpdateWorkOrderComponent = viewChild.required<MassUpdateWorkOrderController>(MassUpdateWorkOrderController);
    travelerReportGrid = viewChild.required<GridComponent>('travelerReportGrid');
    changeCommentsAttachmentComponent = viewChild.required<TipAttachmentBarComponent>('changeCommentsAttachment');
    changeCommentsZoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);


    massUpdateAllowed = computed(() => {
        const currentState = this.tipSharedService.navigationService.getCurrentState();
        const specificInstructionsHeader = this.domain.workInstructions().specificInstructionsHeader;
        const recordEdited = this.domain.workInstructions().recordEdited;
        const accessType = this.domain.accessType();
        const selectedWo = this.selectedWoSignal();
        const queryType = this.domain.workInstructions().queryType;
        const header = this.domain.workInstructions().header;

        let flag = false;

        if (currentState.name.includes('/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions') ||
            currentState.name.includes('/app/workinstruction/workordersteprelation/workorderstepspecificinstructions')) {

            if (!this.objectIsEmpty(specificInstructionsHeader) &&
                !recordEdited &&
                accessType == 'E') {

                if (queryType == 'workOrder' &&
                    !this.isBlankField(specificInstructionsHeader.workOrder)) {
                    flag = true;
                } else if (queryType == 'routing' &&
                    !this.isBlankField(specificInstructionsHeader.routeCode)) {
                    flag = true;
                }
            }

            if (!this.objectIsEmpty(header) &&
                (header.approvalStatus == 'NEW' || header.planNumber != 0)) {
                flag = false;
            }

            if (this.changeEventMassUpdateData()) {
                flag = true;
            }
        }

        return flag;
    });

    changeEventDisabled = computed(() => {
        const queryType = this.domain.workInstructions().queryType;
        const selectedWo = this.selectedWoSignal();

        if (queryType != 'routing' &&
            selectedWo &&
            selectedWo.planApprovalStatus == "APPROVED") {
            return false;
        }
        return true;
    });

    cancelChangeEventDisabled = computed(() => {
        const queryType = this.domain.workInstructions().queryType;
        const selectedWo = this.selectedWoSignal();

        if (queryType != 'routing' &&
            selectedWo &&
            selectedWo.planApprovalStatus == "NEW" &&
            !this.hasChangeEventParent()) {
            return false;
        }
        return true;
    });

    changeReportEnabled = computed(() => {
        const queryType = this.domain.workInstructions().queryType;
        const selectedWo = this.selectedWoSignal();

        if (queryType != 'routing' &&
            selectedWo &&
            selectedWo.changeEventNum > 0) {
            return false;
        }
        return true;
    });

    planApprovalTypeDisabled = computed(() => {
        return this.cancelChangeEventDisabled() ||
               this.domain.sfeSetup().sfePwAdmin.alwEditApprType == 'F';
    });

    isCommentsSaveCancelButtonDisabled() {
        const disabled = this.isChangeCommentsDisabled();
        if (disabled) {
            return true;
        }

        // Check if current text differs from original
        const currentText = this.domain.workInstructions().header.changeCommentsText || '';
        const originalText = this.domain.workInstructions().selectedWo.changeCommentsText || '';
        const hasChanges = currentText !== originalText;

        return !hasChanges;
    }

    isHoldStepEditable = computed(() => {
        const screenIsViewOnly = this.domain.screenIsViewOnly();
        const selectedWo = this.selectedWoSignal();
        const approvalStatus = selectedWo?.planApprovalStatus || null;
        const recordEdited = this.domain.recordEdited();
        const changeEventParentWorkOrder = selectedWo?.changeEventParentWorkOrder || null;

        return (!screenIsViewOnly) &&
               approvalStatus == "NEW" &&
               !recordEdited &&
               !changeEventParentWorkOrder &&
               !this.domain.wiLockState.lockedByOther;
    });

    constructor(public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super( 'workInstruction', domain, tipSharedService, workInstructionService, notificationService, router );
    }


    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        if (this.domain.workInstructions() && this.domain.workInstructions().selectedWo) {
            this.selectedWoSignal.set(this.domain.workInstructions().selectedWo);
        }
    }

    ngAfterViewInit(): void {
        this.initChangeCommentsAttachBar();
    }

    ngOnDestroy(): void {
        this.unlockAndResetState(undefined, true);
        super.onDestroy();
    }

    onConstructor(): void {
        // this.domain = workinstructiondomain;
        //this.workInstructionService = workInstructionService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService.set(this.tipSharedService.messageDialogBoxService);
        this.workOrderMRUValues.set([]);
        this.routeCodeMRUValues.set([]);
        this.partNumberMRUValues.set([]);
        this.planApprovalTypes.set([]);
        this.travelerReportSelectedSteps.set([]);

        if ( !this.domain.workInstructions() ) {
            this.domain.workInstructions.set({
                header: {},
                selectedWo:{},
            });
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

        this.subscribeToEventQueueService(this.domain, 'APPROVAL_PARENT_RECORD_CHANGED', () => {
            self.selectedWoSignal.set(self.domain.workInstructions().selectedWo);
            self.updateChangeCommentsViewOnlyState();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_WORK_ORDER_SELECTION', () => {
            self.selectedWoSignal.set(self.domain.workInstructions().selectedWo);
            self.isChangeCommentsEdited.set(false);
            // Clear stale text immediately, then reload via WorkInstructionController so the
            // OVERRIDE loadChangeComments (with cdr.markForCheck()) runs and properly
            // updates the dx-html-editor on first selection.
            self.domain.workInstructions.update(wi => {
                wi.header.changeCommentsText = '';
                if (wi.selectedWo) { wi.selectedWo.changeCommentsText = ''; }
                return wi;
            });
            self.populateChangeComments();
        });

        this.subscribeToEventQueueService(this.domain, 'RESET_ALL_DIRTY_FLAGS', () => {
            self.isChangeCommentsEdited.set(false);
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
            this.domain.screenIsViewOnly.set(false);
        } else {
            this.domain.screenIsViewOnly.set(true);
        }
        this.validateUnAuthorizedAccess("SFEfrmSfeWorkInstructions822");
    }

    activate () {
        this.workOrderMRUValues.set(this.angularDataService.getMRUList( 'workOrderMRU' ));
        this.routeCodeMRUValues.set(this.angularDataService.getMRUList( 'routeCodeMRU' ));
        this.partNumberMRUValues.set(this.angularDataService.getMRUList( 'partNumberMRU' ));
        this.angularDataService.getPlanningApprovalTypeList({
            "businessUnit": this.userData.businessUnit,
            "active":       true
        }).pipe(map(res => res.body))
            .subscribe(data => {
                this.planApprovalTypes.set([''].concat(data.approvalList.map(approval => approval.planningApprovalType).sort()));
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
                    this.domain.sfeSetup.update(setup => {
                        setup.sfePwAdmin = data.sfePwAdmin;
                        return setup;
                    });
                    this.domain.alwEditRouteInspStepOnly.set(lodash.get(this.domain.sfeSetup(), "alwEditRouteInspStepOnly", "F") == "T");
                }
            });
    }

    setHeader () {
        switch ( this.domain.workInstructions().queryType ) {
            case "routing":
                if ( this.domain.workInstructions().selectedRouting ) {
                    this.domain.workInstructions.update(wi => {
                        wi.header.routeCode = lodash.cloneDeep(wi.selectedRouting.routeCode);
                        if (wi.selectedRouting.partRevision != null) {
                            wi.header.partRevision = lodash.cloneDeep(wi.selectedRouting.partRevision);
                        }
                        if (wi.selectedRouting.partNumber != null) {
                            wi.header.partNumber = lodash.cloneDeep(wi.selectedRouting.partNumber);
                        }
                        wi.header.routingNumber = lodash.cloneDeep(wi.selectedRouting.routeNumber);
                        wi.header.routingSequenceId = lodash.cloneDeep(wi.selectedRouting.routingSequenceId);
                        return wi;
                    });
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions().selectedWo ) {
                    this.populateHeaderForWorkOrderType();
                    this.domain.planningApprovalType.set(this.domain.workInstructions().selectedWo.woPlanningApprovalType ? lodash.cloneDeep(this.domain.workInstructions().selectedWo.woPlanningApprovalType) : lodash.cloneDeep(this.domain.workInstructions().selectedWo.planningApprovalType));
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
        if ( this.domain.workInstructions().queryType == 'workOrder' ) {
            showModal( '#WorkOrderFind' );
            this.workOrderFindFormComponent().showFindForm();
        }
    }

    openRouteCodeFindForm () {
        if ( this.domain.workInstructions().queryType == 'routing' ) {
            showModal( "#routeCodeQuery" );
            this.routeCodeFindFormComponent().showFindForm();
        }
    }

    openPartNumberFindForm (routeCode?: string, pnData?: GItemMaster) {
        if ( this.domain.workInstructions().queryType == 'routing' ) {
            this.pnData = {};
            if (routeCode) {
                this.pnQueryRouteCode = routeCode;
                this.pnData = pnData;
            }
            this.partNumberFindFormComponent().showFindForm(false);
        }
    }

    selectWorkOrderFind ( row ) {
        hideModal( '#WorkOrderFind' );
        if ( row ) {
            this.updateWorkInstructionsHeader('workOrder', row.workOrder);
        }
    }

    routeCodeFindFormGridClickOK ( row ) {
        hideModal( "#routeCodeQuery" );
        if ( row && row.length > 0 ) {
            this.domain.queryData.update(qd => {
                qd.routeCode = row[0].routeCode;
                return qd;
            });
            this.domain.workInstructions.update(wi => {
                wi.selectedRouting = null;
                wi.routingList = null;
                wi.selectedRoutingIndex = null;
                wi.header = {
                    routeCode: row[0].routeCode,
                    workOrder: null,
                    partNumber: null,
                    partRevision: null,
                    routingSequenceId: null,
                    routingNumber: null
                };
                return wi;
            });
            this.domain.routeListGridData.set([]);
            this.setHeader();
            this.domain.dispatchEvent('ROUTE_CODE_SELECTED_FROM_FIND_FORM');
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        hideModal( '#partNumberQuery' );
        if ( rows && rows.length > 0 ) {
            // Set to dataObject so it shows in the UI input field (for work order)
            this.domain.dataObject.update(obj => {
                obj.mdPartNumber = rows[0].partNumber;
                obj.mdPartRevision = rows[0].partRevision;
                return obj;
            });
            // Set to header so it's used in the refresh call
            this.domain.workInstructions.update(wi => {
                wi.header.partNumber = rows[0].partNumber;
                wi.header.partRevision = rows[0].partRevision;
                return wi;
            });
            this.setHeader();
        }
    }

    clear ( type ) {
        this.queryData.set([]);
        this.dataObject.set({});
        this.domain.workInstructions.set({
            header: {},
            selectedWo:{},
            queryType: type
        });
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
            "routeCode":         lodash.cloneDeep( this.domain.workInstructions().header.routeCode ),
            "workOrder":         lodash.cloneDeep( this.domain.workInstructions().header.workOrder ),
            "partNumber":        lodash.cloneDeep( this.domain.workInstructions().header.partNumber ),
            "partRevision":      lodash.cloneDeep( this.domain.workInstructions().header.partRevision ),
            "routingSequenceId": lodash.cloneDeep( this.domain.workInstructions().header.routingSequenceId ),
            "routeNumber":       lodash.cloneDeep( this.domain.workInstructions().header.routingNumber ),
            "businessUnit": ''
        };

        this.queryData.set([]);
        this.dataObject.set({});

        this.domain.workInstructions.update(wi => {
            wi.queryType = type;
            wi.header = header;
            return wi;
        });

        if ( type == "workOrder" ) {
            this.populateHeaderForWorkOrderType();
            this.domain.workInstructions.update(wi => {
                wi.header.manufacturingPlanRequired = wi.selectedWo.manufacturingPlanRequired;
                wi.header.planApprovalStatus = wi.selectedWo.planApprovalStatus;
                return wi;
            });
            this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
        } else if (this.domain.workInstructions().selectedRouting) {
            this.domain.workInstructions.update(wi => {
                wi.selectedRouting.routingSequenceId = wi.header.routingSequenceId;
                return wi;
            });
        }
        header.businessUnit = this.userData.businessUnit;
        if (type == "routing") {
            let routingData = this.domain.workInstructions().selectedRouting || header;
            let getRoutingStepRelationPromise = this.getRoutingStepRelation(routingData);
            Promise.all([ getRoutingStepRelationPromise ]).then(() => {
                this.navigateToSpecificInstructionTab();
            });
        } else {
            let getWoStepRelationPromise = this.getWoStepRelation(this.domain.workInstructions().selectedWo);
            Promise.all([ getWoStepRelationPromise ]).then(() => {
                this.navigateToSpecificInstructionTab();
            });
        }
    }

    // Mass Update
    massUpdate() {
        if (this.domain.workInstructions().queryType == 'workOrder') {
            this.massUpdateWorkOrderComponent().showFindForm(this.domain.workInstructions().specificInstructionsHeader, this.changeEventMassUpdateData());
        } else if (this.domain.workInstructions().queryType == 'routing') {
            this.routeCodeFindFormComponent().showFindForm(false, true);
        }
    }

    routeCodeFindFormGridMultipleClickOK(data) {
        this.massUpdateRouteComponent().showFindForm(this.domain.workInstructions().specificInstructionsHeader, data);
    }

    isBlankField(field) {
        return this.isNullOrEmpty(field) || field == undefined || field == 'N/A';
    }

    setWorkOrderApprovalStatus(status) {
        this.updateWorkInstructionsHeader('approvalStatus', status);
        // if (status === "NEW") {
        //     this.domain.planningApprovalType.set("TEST");
        // }
        if (this.domain.workInstructions().workOrderList && this.domain.workInstructions().workOrderList.length > 0) {
            this.domain.workInstructions.update(wi => {
                wi.workOrderList[wi.selectedWoIndex].planApprovalStatus = status;
                wi.selectedWo.planApprovalStatus = status;
                return { ...wi };
            });
            this.selectedWoSignal.set(lodash.cloneDeep(this.domain.workInstructions().selectedWo));
        }
    }

    async changeEvent() {
        let warningMessage = this.lang().DO_YOU_WISH_TO_INIT_CHANGE_EVENT;
        this.messageDialogBoxService().show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(async response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!await this.verifyLockAndProceed()) return;
                    if (this.domain.workInstructions().header.planNumber == 0 && isNullOrEmpty(this.domain.planningApprovalType())) {
                        this.domain.planningApprovalTypeForChangeEvent.set(null);
                        showModal("#planApprovalTypeSelectModal");
                    } else {
                        this.initChangeEvent();
                    }
                }
            });
    }

    async cancelChangeEvent () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT');
        this.messageDialogBoxService().show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(async response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (!await this.verifyLockAndProceed()) return;
                let params = {
                    "planItem":     "WORK ORDER",
                    "planNumber":   this.domain.workInstructions().selectedWo.planNumber,
                    "planRevision": this.domain.workInstructions().selectedWo.planRevision,
                    "itemValue":    this.domain.workInstructions().selectedWo.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.angularDataService.cancelChangeEvent(params).pipe(map(res => res.body)).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService().show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                        this.domain.workInstructions.update(wi => {
                            wi.selectedWo = lodash.merge({}, wi.selectedWo, data.workOrder);
                            wi.workOrderList[wi.selectedWoIndex] = wi.selectedWo;
                            return wi;
                        });
                        this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.selectedWoSignal.set(lodash.cloneDeep(this.domain.workInstructions().selectedWo));
                        this.getWoStepRelation(this.domain.workInstructions().selectedWo, true);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions().selectedWo);
                        this.setHeader();
                        this.domain.screenIsViewOnly.set(false);
                        this.updateChangeCommentsViewOnlyState();
                        if(this.domain.workInstructions().specificInstructionsIndex !== null && this.domain.workInstructions().specificInstructionList.length > 0){
                            this.domain.workInstructions.update(wi => {
                                wi.specificInstructions = wi.specificInstructionList[wi.specificInstructionsIndex];
                                wi.specificInstructionsHeader = lodash.cloneDeep(wi.specificInstructions);
                                return wi;
                            });
                        }
                        this.isChangeCommentsEdited.set(false);
                        this.unlockAndResetState();
                        this.sendNotificationWithValue(0, this.domain.workInstructions().selectedWo?.workOrder, this.domain.wiLockModuleCode);
                        this.getInstructionText().then(()=>{
                            this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                        });
                    }
                });
            }
        });
    }

    getInstructionText() {
        if (this.domain.workInstructions().specificInstructions && this.domain.workInstructions().specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions().specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions().specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return firstValueFrom(this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))).then(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            this.domain.recordEdited.set(false);
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.update(wi => {
                                wi.specificInstructionsText = data.memoHtml;
                                wi.specificInstructionsHeaderText = lodash.cloneDeep(data.memoHtml);
                                return wi;
                            });
                        }
                    });
            } else {
                this.domain.recordEdited.set(false);
                this.domain.workInstructions.update(wi => {
                    wi.specificInstructionsText = "";
                    wi.specificInstructionsHeaderText = "";
                    return wi;
                });
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    initChangeEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions().selectedWo
        };
        this.angularDataService.workInstChangeEvent( params ).pipe(map(res => res.body))
            .subscribe( data => {
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.showWorkInstructionWarning(data.message);
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.selectedWo = data.workOrder;
                        wi.workOrderList[wi.selectedWoIndex] = data.workOrder;
                        return wi;
                    });
                    this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                    this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                    this.selectedWoSignal.set(lodash.cloneDeep(this.domain.workInstructions().selectedWo));
                    this.getWoStepRelation(this.domain.workInstructions().selectedWo, true);
                    this.setHeader();
                    this.domain.screenIsViewOnly.set(false);
                    this.updateChangeCommentsViewOnlyState();
                    this.sendNotificationWithValue(0, this.domain.workInstructions().selectedWo?.workOrder, this.domain.wiLockModuleCode);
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
        if (this.domain.workInstructions().queryType != 'routing' && (this.domain.workInstructions().selectedWo && this.domain.workInstructions().selectedWo.planApprovalStatus != "APPROVED")) {
            disabled = false;
        }
        return disabled;
    }

    cancelEvent() {
        let warningMessage = this.lang().DO_YOU_WISH_TO_CANCEL_CHANGE_EVENT;
        this.messageDialogBoxService().show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.initCancelEvent();
                }
            });
    }

    initCancelEvent() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.domain.workInstructions().selectedWo
        };
        this.angularDataService.workInstCancelEvent( params ).pipe(map(res => res.body))
            .subscribe( data => {
                data = data.data;
                $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.showWorkInstructionWarning(data.message);
                } else {
                    if (data.workOrder) {
                        this.domain.workInstructions.update(wi => {
                            wi.selectedWo = data.workOrder;
                            wi.workOrderList[wi.selectedWoIndex] = data.workOrder;
                            return wi;
                        });
                        this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.selectedWoSignal.set(lodash.cloneDeep(this.domain.workInstructions().selectedWo));
                        this.getWoStepRelation(this.domain.workInstructions().selectedWo);
                        this.getWorkOrderSpecificInstructionList(this.domain.workInstructions().selectedWo);
                        this.setHeader();
                        this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                    }
                }
            } );
    }

    changeReport() {
        // this.changeEventReportNumList = [];
        // for (var i = 0;i <= this.domain.workInstructions.selectedWo.changeEventNum; i++) {
        //     this.changeEventReportNumList.push(i);
        // }
        // this.changeEventReportNum = lodash.cloneDeep(this.domain.workInstructions.selectedWo.changeEventNum);

        this.opGridContainer = 'sfeOperationsGridContainer';
        this.sfeOperationsGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.opGridData.set([]);
        this.travelerReportGridHelper.set(new GridHelper(this.angularDataService, this.opGridContainer, this.sfeOperationsGenericName, this.travelerReportGrid().getGridInstance()));
        this.travelerReportGridConfig.set(this.getTravelerReportGridConfig(this));
        // The modal is opened from inside getChangeInstReportData() once the step data
        // has been loaded, so "Select All" can never run against a partially-loaded grid.
        this.getChangeInstReportData();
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
            this.travelerReportSelectedSteps.set(e.selectedRowsData);
        };
        travelerReportGridConfig.selection = {
            "mode": 'multiple'
        };
        travelerReportGridConfig.stateStoring = this.travelerReportGridHelper()!.initGridStateStoring();

        return travelerReportGridConfig;
    }

    getChangeInstReportData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "workOrder":    this.domain.workInstructions().selectedWo.workOrder
        };
        this.angularDataService.getWorkInstructionChangeEvents( params ).pipe(map(res => res.body)).subscribe( data => {
            $log.info( 'workInstruction: ', data );
            if ( data.message ) {
                this.messageDialogBoxService().show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.opGridData.set(data.opSteps);
                // Open the modal only after the grid data is bound so the header
                // "Select All" operates on the fully-loaded step list.
                showModal( '#travelerReportModal' );
            }
        } );
    }

    processTravelerReport() {

        let dataGrid = this.travelerReportGrid().getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        if (rows && rows.length > 0) {
            this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'workInstructionChangeEventReport', fields: this.prepParamsForReport()});
        } else {
            this.messageDialogBoxService().show("MUST_SELECT_A_ROW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return;
    }

    cancelTravelerReport() {
        showModal('#travelerReportModal');
    }

    prepParamsForReport () {
        let params: WorkOrderQueryRequestDTO = {};
        params.workOrder = this.domain.workInstructions().selectedWo.workOrder ? this.domain.workInstructions().selectedWo.workOrder : "";
        params.businessUnit = this.domain.workInstructions().selectedWo.businessUnit;
        params.partNumber = this.domain.workInstructions().selectedWo.partNumber ? this.domain.workInstructions().selectedWo.partNumber : "";
        params.partRevision = this.domain.workInstructions().selectedWo.partRevision ? this.domain.workInstructions().selectedWo.partRevision : "";
        params.project = this.domain.workInstructions().selectedWo.project ? this.domain.workInstructions().selectedWo.project : "";
        params.workCenter = this.domain.workInstructions().selectedWo.workCenter ? this.domain.workInstructions().selectedWo.workCenter : "";
        params.printOneReportForEachSerial = this.printOneReportForEachSerial() ? this.printOneReportForEachSerial() : false;
        params.workOrderTemplateUsed = this.domain.workInstructions().selectedWo.workOrderTemplateUsed ? this.domain.workInstructions().selectedWo.workOrderTemplateUsed : "";  // TFS-2506375: Renamed from woRoutingTemplate
        params.selectedWorkOrderSteps = this.getSelectedWorkOrderSteps();
        params.changeEventNum = this.domain.workInstructions().selectedWo.changeEventNum;
        params.allStepCount = this.opGridData().length;
        return params;
    }

    getSelectedWorkOrderSteps() {
        let dataGrid = this.travelerReportGrid().getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        let workOrderStepsString = JSON.stringify(rows);
        return workOrderStepsString;
    }

    planApprovalTypeChanged() {
        this.acquireLockAndMarkDirty(
            'Plan Approval Type',
            () => this.isChangeCommentsEdited(),
            (value) => { this.isChangeCommentsEdited.set(value); },
            () => this.isChangeCommentsDisabled()
        );
        this.approvalTypeChanged.set(true);
    }

    planApprovalTypeSave() {
        //auto saving aplan approval type
        if (this.approvalTypeChanged()) {
            this.domain.workInstructions.update(wi => {
                wi.selectedWo.planningApprovalType = this.domain.planningApprovalType() == '' ? null : lodash.cloneDeep(this.domain.planningApprovalType());
                return wi;
            });
            let params = {
                "businessUnit": this.userData.businessUnit,
                "qryResult":    this.domain.workInstructions().selectedWo
            };
            this.angularDataService.workOrderPlanApprovalUpdate( params ).pipe(map(res => res.body))
                .subscribe( data => {
                    data = data.data;
                    $log.info( 'workInstruction: ', data );
                    if ( data && data.message ) {
                        this.showWorkInstructionWarning(data.message);
                    } else {
                        this.releaseLockAndMarkClean(
                            'Plan Approval Type',
                            () => this.isChangeCommentsEdited(),
                            (value) => { this.isChangeCommentsEdited.set(value); }
                        );
                        this.approvalTypeChanged.set(false);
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
        return this.domain.workInstructions() &&
               this.domain.workInstructions().selectedWo &&
               !this.isNullOrEmpty(this.domain.workInstructions().selectedWo.changeEventParentWorkOrder);
    }

    setWorkOrderMaxStepAndSubStep(opStepsList) {
        this.domain.woMaxStepOrder.set(0);
        this.domain.woMaxStepOrderSub.set(0);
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
                this.domain.woMaxStepOrder.set(opStep.stepOrder);
                this.domain.woMaxStepOrderSub.set(opStep.stepOrderSub);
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
                    this.messageDialogBoxService().show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                let woInList = this.domain.workInstructions().workOrderList.find(r => r.workOrder == wo.workOrder);
                this.updateWorkOrderData(woInList, wo);
            });
        }
    }

    updateCurrentWorkOrderData(workOrderObj) {
        let selectedWo = this.domain.workInstructions().selectedWo || null;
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
        return this.domain.workInstructions()?.selectedWo?.workOrder || null;
    }

    getCurrentApprovalStatus() {
        return this.domain.workInstructions()?.selectedWo?.planApprovalStatus || null;
    }

    openStepOrderFindForm() {
        this.stepOrderFindFormComponent().showFindForm(this.getCurrentWorkOrderCode(), '', null, false, true);
    }

    stepOrderFindFormGridClickOK(selectedRows) {
        let holdStep = selectedRows[0];
        if (holdStep &&
            (holdStep.stepOrder != this.domain.workInstructions().selectedWo.holdStepOrder ||
                holdStep.stepOrderSub != this.domain.workInstructions().selectedWo.holdStepOrderSub)) {
            this.updateHoldStep(holdStep.stepOrder, holdStep.stepOrderSub);
        }
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = this.domain.workInstructions()?.selectedWo?.holdStepOrder || null;
        let holdStepOrderSub = this.domain.workInstructions()?.selectedWo?.holdStepOrderSub || null;
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    handleTabNavigation(event: Event, targetState?: string, releaseLockOnNavigate: boolean = false): void {
        event.preventDefault();
        event.stopPropagation();
        const currentState = this.tipSharedService.navigationService.getCurrentState().name;
        const isOnStepOrderPage = currentState.includes('workordersteprelation') ||
                                  currentState.includes('workinstructionsteprelation');

        if (isOnStepOrderPage && this.domain.wiLockState.isStepOrderDirty) {
            if (releaseLockOnNavigate) {
                // Discard pending step changes and release lock before navigating
                this.unlockAndResetState();
                this.domain.recordEdited.set(false);
            } else {
                this.isStepOrderOrSpecificInstructionsDirty();
                return;
            }
        }
        if (targetState) {
            this.navigate([targetState], {});
        }
    }

    headerPartNumberChanged() {
        let params = {
            "partNumber":   this.domain.workInstructions().header.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.workInstructionService.getPartNumberList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService().show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.gItemMasterList && data.gItemMasterList.length > 0) {
                this.updateWorkInstructionsHeader('partRevision', data.gItemMasterList[0].partRevision);
            }
        });
    }

    updateWorkInstructionsHeader(field: string, value: any) {
        this.domain.workInstructions.update(wi => {
            wi.header[field] = value;
            // When DxHtmlEditor normalizes text (e.g. plain text → <p>...</p>) and fires valueChange,
            // keep selectedWo in sync so the Save button doesn't falsely enable.
            // Only do this when the user has not started editing (isChangeCommentsEdited === false).
            if (field === 'changeCommentsText' && !this.isChangeCommentsEdited() && wi.selectedWo) {
                wi.selectedWo.changeCommentsText = value;
            }
            return wi;
        });
        if (field === 'changeCommentsText') {
            this.refreshDataSource.update(v => v + 1);
        }
    }

    populateHeaderForWorkOrderType() {
        console.log('[WI ChangeComments] populateHeaderForWorkOrderType called. selectedWo.changeCommentsText:', this.domain.workInstructions().selectedWo?.changeCommentsText?.substring(0, 100), 'changeCommentsMtsn:', this.domain.workInstructions().selectedWo?.changeCommentsMtsn);
        this.domain.workInstructions.update(wi => {
            wi.header.workOrder = lodash.cloneDeep(wi.selectedWo.workOrder);
            wi.header.partNumber = lodash.cloneDeep(wi.selectedWo.partNumber);
            wi.header.partRevision = lodash.cloneDeep(wi.selectedWo.partRevision);
            wi.header.planNumber = lodash.cloneDeep(wi.selectedWo.planNumber);
            wi.header.planRevision = lodash.cloneDeep(wi.selectedWo.planRevision);
            wi.header.approvalStatus = lodash.cloneDeep(wi.selectedWo.planApprovalStatus);
            wi.header.changeEventNum = lodash.cloneDeep(wi.selectedWo.changeEventNum);
            wi.header.holdStepOrder = lodash.cloneDeep(wi.selectedWo.holdStepOrder);
            wi.header.holdStepOrderSub = lodash.cloneDeep(wi.selectedWo.holdStepOrderSub);
            // Initialize changeCommentsText from selectedWo to prevent mismatch during loading
            wi.header.changeCommentsText = lodash.cloneDeep(wi.selectedWo.changeCommentsText || '');
            return wi;
        });
        this.populateChangeComments();
        this.initChangeCommentsAttachBar();
        this.isChangeCommentsEdited.set(false);
    }

    loadChangeComments(): void {
        let mtsn = this.domain.workInstructions().header.changeCommentsMtsn;
        if(!mtsn) {
            this.domain.workInstructions.update(wi => {
                wi.header.changeCommentsText = "";
                wi.selectedWo.changeCommentsText = "";
                return wi;
            });
            this.refreshDataSource.update(v => v + 1);
            return;
        }
        let changeCommentsMemoReqDto: any = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getMemoText(changeCommentsMemoReqDto).pipe(map((response: any) => response.body))
            .subscribe((data: any) => {
                console.log('[WI ChangeComments] getMemoText response received. data.text:', data?.text ? data.text.substring(0, 100) : '(empty)');
                if(data.text) {
                    this.domain.workInstructions.update(wi => {
                        wi.header.changeCommentsText = lodash.cloneDeep(data.text);
                        wi.selectedWo.changeCommentsText = lodash.cloneDeep(data.text);
                        return wi;
                    });
                    console.log('[WI ChangeComments] header.changeCommentsText set to fetched text. Signal updated.');
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.header.changeCommentsText = "";
                        wi.selectedWo.changeCommentsText = "";
                        return wi;
                    });
                    console.log('[WI ChangeComments] No text in response - cleared changeCommentsText');
                }
                this.refreshDataSource.update(v => v + 1);
            });
    }

    openZoomMemoFormChangeComments(): void {
        let zoomElement: ZoomElementDataType = {
            "id":            "changeCommentsText",
            "isReadOnly":    this.isChangeCommentsDisabled(),
            "dataSource":    this.domain.workInstructions().header,
            "bindValue":     "changeCommentsText",
            "ngChangeEvent": this.updateChangeComments.bind(this)
        };
        this.changeCommentsZoomMemoForm().openZoomMemoForm(zoomElement);
    }

    initChangeCommentsAttachBar(): void {
        let attachGrp: number = this.domain.workInstructions().header.attachGrpChangeComments;
        const isViewOnly = this.isChangeCommentsDisabled();
        this.domain.changeCommentsAttachSettings.set({
            "isViewOnly": isViewOnly,
            "moduleType":          'G',
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       attachGrp ? attachGrp : 0,
            "viewingDoc":          false
        });
        this.setupAttachBars(this.domain.changeCommentsAttachSettings());
    }

    onChangeCommentsContentReady(e: any): void {
        const quillInstance = e.component.getQuillInstance();
        removeFontOnPasteFromHtml(quillInstance);
    }

    onChangeCommentsFocusIn(e: any): void {
        this.updateChangeComments();
    }

    saveChangeComments(): void {
        console.log('[WI ChangeComments] saveChangeComments called. header.changeCommentsText:', this.domain.workInstructions().header?.changeCommentsText?.substring(0, 100));
        this.copyWorOrder(this.domain.workInstructions().header, this.domain.workInstructions().selectedWo)
        let params: any = {
            "businessUnit": this.userData.businessUnit,
            "qryResult":    this.convertDatesForServer(this.domain.workInstructions().selectedWo)
        };
        this.angularDataService.workOrderChangeCommentsSaveOrUpdate( params ).pipe(map(res => res.body))
            .subscribe( data => {
                if ( data && data.message ) {
                    this.showWorkInstructionWarning(data.message);
                } else {
                    this.releaseLockAndMarkClean(
                        'Change Comments',
                        () => this.isChangeCommentsEdited(),
                        (value) => { this.isChangeCommentsEdited.set(value); }
                    );
                    this.domain.workInstructions.update(wi => {
                        wi.selectedWo = data.workOrder;
                        wi.workOrderList[wi.selectedWoIndex] = data.workOrder;
                        return wi;
                    });
                    this.selectedWoSignal.set(lodash.cloneDeep(this.domain.workInstructions().selectedWo));
                    this.updateDmWhereUsedList();
                    this.setHeader();
                    this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
                }
            } );
    }

    cancelChangeComments(): void {
        this.copyWorOrder(this.domain.workInstructions().selectedWo, this.domain.workInstructions().header);
        this.initChangeCommentsAttachBar();
        this.releaseLockAndMarkClean(
            'Change Comments',
            () => this.isChangeCommentsEdited(),
            (value) => { this.isChangeCommentsEdited.set(value); }
        );
        this.isChangeCommentsEdited.set(false);
    }

    copyWorOrder(fromWo: any, toWo: any) {
        toWo.changeCommentsText = fromWo.changeCommentsText ? cloneDeep(fromWo.changeCommentsText) : '';
        toWo.changeCommentsMtsn = fromWo.changeCommentsMtsn ? cloneDeep(fromWo.changeCommentsMtsn) : 0;
        toWo.attachGrpChangeComments = fromWo.attachGrpChangeComments ? cloneDeep(fromWo.attachGrpChangeComments) : 0;
    }

    updateChangeComments(): void {
        this.acquireLockAndMarkDirty(
            'Change Comments',
            () => this.isChangeCommentsEdited(),
            (value) => { this.isChangeCommentsEdited.set(value); },
            () => this.isChangeCommentsDisabled()
        );
        this.refreshDataSource.update(v => v + 1);
    }

    saveChangeCommentsAttachments(attachmentGrp: number): void {
        this.updateWorkInstructionsHeader('attachGrpChangeComments', attachmentGrp ? attachmentGrp : 0);
        this.acquireLockAndMarkDirty(
            'Change Comments Attachments',
            () => this.isChangeCommentsEdited(),
            (value) => { this.isChangeCommentsEdited.set(value); },
            () => this.isChangeCommentsDisabled()
        );
        this.isChangeCommentsEdited.set(true);
    }

    updateDmWhereUsedList(): void {
        let selectedWo: any = this.domain.workInstructions().selectedWo;
        const currentSettings = this.changeCommentsAttachmentComponent().settings();

        this.domain.changeCommentsAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: selectedWo.attachGrpChangeComments,
            whereUsedModule: "WO",
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(
                null, selectedWo.partNumber, null, "W/O Change Comments", selectedWo.workOrder
            )
        });

        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.domain.changeCommentsAttachSettings()],
            this.changeCommentsAttachmentComponent().attachmentService,
            this.changeCommentsAttachmentComponent().lang()
        );
    }

    changeEventPlanApprovalOk(): void {
        this.domain.workInstructions.update(wi => {
            wi.selectedWo.woPlanningApprovalType = this.domain.planningApprovalTypeForChangeEvent();
            wi.disallowApprove = false;
            return wi;
        });
        this.domain.planningApprovalType.set(this.domain.planningApprovalTypeForChangeEvent());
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