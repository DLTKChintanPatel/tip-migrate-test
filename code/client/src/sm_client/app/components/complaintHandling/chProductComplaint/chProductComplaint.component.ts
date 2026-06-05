import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, signal, viewChild, viewChildren, effect } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChProductComplaintDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, MODULE_NAME } from "src/sm_client/app/components/common/enums-angular";
import { CorrectiveActionFindFormComponent, CorrectiveActionFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ComplaintHandlingDomain, WarningMessageType } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChProductComplaintService } from "./chProductComplaint.service";
import lodash from 'lodash';
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { ChIdentification } from "src/sm_client/app/common/dataservice/domain/chIdentification.model";
import { ChSerialMaster } from "src/sm_client/app/common/dataservice/domain/chSerialMaster.model";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { hideModal, openTabFunction, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChComplaintDTO } from "src/sm_client/app/common/dataservice/dto/chComplaintDTO.model";
import { GComplaintCode } from "src/sm_client/app/common/dataservice/domain/gComplaintCode.model";
import { ChEnvironment } from "src/sm_client/app/common/dataservice/domain/chEnvironment.model";
import { ChProductGroup } from "src/sm_client/app/common/dataservice/domain/chProductGroup.model";
import { ChProductSubgroup } from "src/sm_client/app/common/dataservice/domain/chProductSubgroup.model";
import { ChEventLocation } from "src/sm_client/app/common/dataservice/domain/chEventLocation.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import $log from 'hlog';
import { ChBaseDTO } from "src/sm_client/app/common/dataservice/dto/chBaseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { ChProductComplaintListDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintListDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChProductDTO } from "src/sm_client/app/common/dataservice/dto/chProductDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { ValidatePartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberResponseDTO.model";
import { ValidateCustomerPartRelationRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateCustomerPartRelationRequestDTO.model";
import { ValidateCustomerPartRelationResponseDTO } from "src/sm_client/app/common/dataservice/dto/validateCustomerPartRelationResponseDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { ChSerialProductListDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductListDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { ImCustomData } from "src/sm_client/app/common/dataservice/domain/imCustomData.model";
import { ChLetterListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListResponseDTO.model";
import { ChLetterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListRequestDTO.model";
import { StandardTextFindFormOkClickEvent } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { ValueChangedEvent } from "devextreme/ui/html_editor";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { getAdditionalDmWhereUsedData, prepareSingularMessage } from "src/sm_client/app/utils/tipUtils";
import { ChClosure } from "src/sm_client/app/common/dataservice/domain/chClosure.model";
import { map } from "rxjs";
import { ChClosureListDTO } from "src/sm_client/app/common/dataservice/dto/chClosureListDTO.model";
import { DmWhereUsedDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model";
import { isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

export interface TraceOrAssignGridRecord extends ChSerialMaster {
    chsn?:            number;
    chLetter?:        string;
    sn?:              string;
    storedUid?:       string;
    rawUid?:          string;
    concatenatedUid?: string;
    businessUnit?:    string;
}

export type ChComplaintDateKeys = "dateWarrantyExp" | "dateShipped" | "dateOfIncident";

export interface ChComplaintExtendedDTO extends Omit<ChComplaintDTO, ChComplaintDateKeys> {
    complaintCodeList?:  GComplaintCode[];
    environmentList?:  ChEnvironment[];
    productGroupList?:  ChProductGroup[];
    productSubGroupList?:  ChProductSubgroup[];
    eventLocationList?:  ChEventLocation[];
    dateWarrantyExp?: Date | string;
    dateShipped?: Date | string;
    dateOfIncident?: Date | string;
}

export type ChProductDateKeys = "dateActualReturn" | "dateExpectReturn";

export interface ChProductExtendedDTO extends Omit<ChProductDTO, ChProductDateKeys> {
    processCode?: string;
    disposition?: string;
    causeCode?: string;
    dateActualReturn?: Date | String;
    dateExpectReturn?: Date | String;
    priorityRating?: string;
}

export interface ChProductComplaintExtendedDTO extends Omit<ChProductComplaintDTO, "complaint" | "product"> {
    complaint?: ChComplaintExtendedDTO;
    product?: ChProductExtendedDTO;
}

@Component({
    selector: 'ch-product-complaint',
    templateUrl: './chProductComplaint.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        WorkOrderFindFormComponent,
        TipUiSortableComponent,
        PartNumberFindFormComponent,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        DxHtmlEditorModule,
        GridComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        CorrectiveActionFindFormComponent,
        DataSegmentFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        AlternatePartFindFormComponent,
        ProgramFindFormComponent,
        ManufacturerFindFormComponent
    ],
})
export class ChProductComplaintComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    stateName: string;
    stateParams: any;
    siState: string;
    complaintVisible = signal<boolean>(false);

    serialAssignGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    serialAssignGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    traceGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    traceGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    letterListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    letterListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    assignGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    assignGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    traceGridData = signal<TraceOrAssignGridRecord[]>([]);
    traceGridConfig = signal<TipGridConfig<TraceOrAssignGridRecord>>(null);
    assignGridData = signal<TraceOrAssignGridRecord[]>([]);
    assignGridConfig = signal<TipGridConfig<TraceOrAssignGridRecord>>(null);
    serialAssignGridData = signal<ChSerialMaster[]>([]);
    serialAssignGridConfig = signal<TipGridConfig<ChSerialMaster>>(null);

    assignGridHelper: GridHelper;
    traceGridHelper: GridHelper;
    serialAssignGridHelper: GridHelper;
    loginIdGridHelper: GridHelper;
    letterListGridHelper: GridHelper;

    // ✨ Signal-based sortable options for optimal OnPush performance
    sortableOptionsCHDrawer = signal<TipUiSortableOptions>({});
    sortableOptionsGeneralView = signal<TipUiSortableOptions>({});
    sortableOptionsProductInfoView = signal<TipUiSortableOptions>({});
    sortableOptionsProductCommentView = signal<TipUiSortableOptions>({});
    sortableOptionsComplaintView = signal<TipUiSortableOptions>({});
    sortableOptionsProblemDescriptionView = signal<TipUiSortableOptions>({});
    generalView = signal<TipQaUiElement[]>([]);

    // ✨ Signal to trigger UI refresh when elements are mutated
    refreshDataSource = signal<number>(0);
    productInfoView = signal<TipQaUiElement[]>([]);
    productCommentView = signal<TipQaUiElement[]>([]);
    complaintView = signal<TipQaUiElement[]>([]);
    problemDescriptionView = signal<TipQaUiElement[]>([]);

    letterHighest: string;
    chProductComplaint: ChProductComplaintExtendedDTO;
    chProductComplaintOrig: ChProductComplaintExtendedDTO;
    taskPlanEnable: boolean;
    taskPlanHide : boolean;
    processClick : boolean;
    creatingCH: boolean;
    userClickedOkayForChDescWarning: number[];
    userClickedOkayForEventProblemWarning: number[];
    internalUser: boolean;
    textLoadedSet: Set<number>;
    investTextLoadedSet: Set<number>;
    hasDependency = signal<boolean>(false);
    canEditWithoutReverse: boolean;
    preventAutoAllocateExistingLetters: boolean;
    canEditThisStatus: boolean;
    dataLoading: boolean;
    chTypeObject: ChType;
    chPwAdmin: ChPwadmin;
    isChNonTraceable = signal<boolean>(false);
    currentLineIndex: number;
    savedDataWarningMsgs: WarningMessageType[];
    invalidField: WarningMessageType;
    origIdx: number;
    validData: boolean;
    isStatusViewOnly = signal<boolean>(false);
    nextStatusAssignee: string;
    userAcceptedAllWarnings: boolean;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    assignToTemp: string;
    creatingCh: boolean;
    eventObjFor: any;
    moveData: TraceOrAssignGridRecord[];
    chSerialMasterListBasedOnLetterForTrace: ChSerialMaster[];
    chSerialMasterListBasedOnLetterForAssign: ChSerialMaster[];
    autoAssignSerial: boolean;
    workOrder: GWorkOrders;
    projectList: GProject[];

    letterListGridData = signal<ChLetterListResponseDTO[]>([]);
    letterListGridConfig: TipGridConfig<ChLetterListResponseDTO>;

    // ✨ Signal-based ViewChildren and ViewChild
    elementComponentList = viewChildren(TipQaUiSignalComponent);
    adminUiDrawer = viewChild(TipAdminUiDrawerComponent);

    addedNewLine: boolean;

    isCustomerPartDialogOpen: boolean = false;
    moduleName: string;
    popup5WhyData: any;

    serialAssignDataGrid = viewChild<GridComponent>('serialAssignGrid');
    loginIdDataGrid = viewChild<GridComponent>('loginIdGrid');
    traceDataGrid = viewChild<GridComponent>('traceGrid');
    assignDataGrid = viewChild<GridComponent>('assignGrid');
    letterListDataGrid = viewChild<GridComponent>('letterListGrid');

    commentAttachSettings: TipAttachmentSettings;
    problemAttachSettings: TipAttachmentSettings;

    correctiveActionFindFormComponent = new LazyLoadedChildHelper<CorrectiveActionFindFormComponent>();
    fiveWhyPopUpTitle: string;
    correctiveActionFindFormComponentRef = viewChild(CorrectiveActionFindFormComponent);
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponentRef = viewChild<PartNumberFindFormComponent>('partNumberFindFormFromChProdComp');
    zoomMemoFormComponentRef = viewChild(TipZoomMemoFormComponent);
    infoDrillDownComponentRef = viewChild(TipInfoDrilldownComponent);
    dataSegmentFindFormComponentRef = viewChild(DataSegmentFindFormComponent);
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponentRef = viewChild(WorkOrderFindFormComponent);
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormComponentRef = viewChild(LocationFindFormComponent);
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponentRef = viewChild(ProjectFindFormComponent);
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormComponentRef = viewChild(ContractFindFormComponent);
    alternateFindFormComponent = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    alternateFindFormComponentRef = viewChild(AlternatePartFindFormComponent);
    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormComponentRef = viewChild(ProgramFindFormComponent);
    manufacturerFindFormComponent = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    manufacturerFindFormComponentRef = viewChild(ManufacturerFindFormComponent);
    loginIdFindFormComponentRef = viewChild(LoginIdFindFormComponent);
	closureCommentsEditorComponent = viewChild<DxHtmlEditorComponent>("closureCommentsEditorComponent");
    closureAttachmentBarComponent = viewChild<TipAttachmentBarComponent>("closureAttachmentBarComponent");
	closureCommentsModel = signal<string>("");
	closureAttachmentSettings = signal<TipAttachmentSettings>({} as TipAttachmentSettings);
    prevClsAttachGrp: number;
    chClosure: ChClosure = {};

    constructor(public chProductComplaintService: ChProductComplaintService, public domain: ComplaintHandlingDomain, public complainthandlingservice: ComplaintHandlingService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public chTypeDomain: ChTypeDomain, router: Router, private cdr: ChangeDetectorRef) {
        super('chProductComplaint', domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain, router);

        // ✨ Effect to handle viewChild initialization (replaces setter-based @ViewChild pattern)
        effect(() => {
            const correctiveAction = this.correctiveActionFindFormComponentRef();
            if (correctiveAction) this.correctiveActionFindFormComponent.componentSetter(correctiveAction);

            const partNumber = this.partNumberFindFormComponentRef();
            if (partNumber) this.partNumberFindFormComponent.componentSetter(partNumber);

            const zoomMemo = this.zoomMemoFormComponentRef();
            if (zoomMemo) this.zoomMemoFormComponent.componentSetter(zoomMemo);

            const infoDrill = this.infoDrillDownComponentRef();
            if (infoDrill) this.domain.infoDrillDownComponent.componentSetter(infoDrill);

            const dataSegment = this.dataSegmentFindFormComponentRef();
            if (dataSegment) this.dataSegmentFindFormComponent.componentSetter(dataSegment);

            const workOrder = this.workOrderFindFormComponentRef();
            if (workOrder) this.workOrderFindFormComponent.componentSetter(workOrder);

            const location = this.locationFindFormComponentRef();
            if (location) this.locationFindFormComponent.componentSetter(location);

            const project = this.projectFindFormComponentRef();
            if (project) this.projectFindFormComponent.componentSetter(project);

            const contract = this.contractFindFormComponentRef();
            if (contract) this.contractFindFormComponent.componentSetter(contract);

            const alternate = this.alternateFindFormComponentRef();
            if (alternate) this.alternateFindFormComponent.componentSetter(alternate);

            const program = this.programFindFormComponentRef();
            if (program) this.programFindFormComponent.componentSetter(program);

            const manufacturer = this.manufacturerFindFormComponentRef();
            if (manufacturer) this.manufacturerFindFormComponent.componentSetter(manufacturer);

            const loginId = this.loginIdFindFormComponentRef();
            if (loginId) this.domain.loginIdFindFormComponet.componentSetter(loginId);
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.updateChType = this.updateChType.bind(this);
        this.chRecord = {};
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.previousStateName = this.tipSharedService.stateInfoService.getPreviousState();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if ( this.domain.getSiStateData() ) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.tipSharedService.stateInfoService.getPreviousState();
        }

        if (!this.domain.userCanViewProduct()) {
            //angular.element('#complaint').trigger('click');
            this.complaintVisible.set(true);
        } else {
            this.complaintVisible.set(false);
        }

        this.initiateGridContainerAndGenericNames();
        this.chProductComplaint = {
            product: {},
            complaint: {}
        };
        this.currentNumber.set(-1);
        this.letterHighest = '';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        this.domain.sName = this.lastDotName(this.stateName);
        // this.isProcessVisible = true;
        this.domain.isFromChUIConfig = false;
        if ( this.stateName.includes('chtypeuiconfig') ) {
            this.domain.isFromChUIConfig = true;
            this.domain.clearRecordSpecificDomainData();
            this.domain.setIsStateFromChUIConfig(true);
            this.domain.setChTypeObject(this.chTypeDomain.currentSelectedRecord);
            this.domain.setChType(lodash.get(this, "chTypeDomain.currentSelectedRecord.chType", ""));

            this.subscribeToEventQueueService(this.chTypeDomain, "CANCEL_CH_TYPE_CHANGES", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_TYPE_RECORD_CHANGED_CHILD", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_SHOW_HISTORY_CHANGED", () => {
                this.navigateWithReload(this.router.url);
            });
        }
        this.creatingCH = false;
        // this.caChanged = new Set();
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];
        this.domain.defaultContacts = [];
        this.traceGridData.set([]);
        this.assignGridData.set([]);
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency.set(true);

        if ( this.siState == "/app/source-inspection/sourcenccriteriaselect" || this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate" ) {
            this.domain.setChData( this.tipSharedService.angularDataService.getChData() );
            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
            this.domain.setSiStateData( this.siState );
            let chRecord: ChIdentification = !lodash.isEmpty(this.tipSharedService.angularDataService.getChData()) ? this.tipSharedService.angularDataService.getChData().chRecord
                : undefined;
            if(!lodash.isUndefined(chRecord)) {
                this.domain.chData.chRecord.isChViewOnly = false;
            }
        } else if ( this.previousStateName == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult" ) {
            this.domain.setChData( this.stateParams.chData );
            this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
            this.domain.chData.chRecord.isChViewOnly = false;
        }

        this.setIsStatusViewOnly( false );
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.domain.isChUpdating.set(false);
        this.addedNewLine = false;
        // $scope.$on( 'tip:logout', () => {
        //     $log.info( "chProductComplaint tip:logout" );
        //     this.removeOrAddListeners( false );
        //     var doLogout = this.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         this.logout( true );
        //     } else {
        //         this.springlogout();
        //     }
        // } );
        let self = this;
        this.subscribeToEventQueueService(this.domain, "CH_RECORD_CHANGED", () => {
            this.navigateWithReload(this.router.url);
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of CH Type Setup
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.domain, "CH_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetterForProduct();
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_SAVE", () => {
            if (this.domain.isSaving) return;
            this.saveCustomElementsData(this.chProductComplaint.product.chLetter);
            this.domain.isSaving = true;
            let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
            const partDetailLoad = this.chProductComplaint.product.partNumber
                ? this.loadPartNumberDetails()
                : Promise.resolve();
            partDetailLoad.then(() => {
                if (chTypeObj.useCustomerToPartRel === 'T' && this.chProductComplaint.product.partNumber) {
                    this.validateCustomerPartRelation().then(isValid => {
                        if (isValid) {
                            this.saveData();
                        }
                    });
                } else if (this.chProductComplaint.product.partNumber && this.chTypeObject.pnValidate === 'V') {
                    this.domain.isSaving = true;
                    this.validatePartNumberAgainstItemMaster().then(isValid => {
                        if (isValid) { this.saveData(); }
                    });
                } else {
                    this.saveData();
                }
            });
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            this.createCa(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_NC", () => {
            this.createNc(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_PROCESS", () => {
            this.process();
        })

        this.subscribeToEventQueueService(this.chTypeDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        })

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ELEMENT_MODIFIED", () => {
            this.dataModified();
        })

        this.subscribeToEventQueueService(this.domain, "STANDARD_TEXT_FIND_FORM_RETURNED", (payload) => {
            let standartTextFindFormEvent: StandardTextFindFormOkClickEvent = payload.payload.event;
            this.standardTextFindFormGridClickOK(standartTextFindFormEvent.memoText, standartTextFindFormEvent.attachmentGrp, standartTextFindFormEvent.attachmentGrpUpdated);
        })

        this.subscribeToEventQueueService(this.domain, "LOGIN_ID_FIND_FORM_RETURNED",  (payload) => {
            let loginIdFindFormEvent: LoginIdFindFormEvent = payload.payload.event;
            this.loginIdFindFormGridClickOK(loginIdFindFormEvent);
        })

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        })

        this.subscribeToEventQueueService(this.chTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST", () => {
            this.setLanguageFromUiConfiguration();
        })
        this.moduleName = "CH";

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.router.url);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();

    }

    initiateGridContainerAndGenericNames(): void {
        this.serialAssignGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_SERIAL_ASSIGN_GRID_CONTAINER;
        this.serialAssignGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_SERIAL_ASSIGN_GRID_GENERIC_NAME;
        this.traceGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_TRACE_GRID_CONTAINER;
        this.traceGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_TRACE_GRID_GENERIC_NAME;
        this.letterListGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LETTER_LIST_GRID_CONTAINER;
        this.letterListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LETTER_LIST_GRID_GENERIC_NAME;
        this.assignGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_ASSIGN_GRID_CONTAINER;
        this.assignGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_ASSIGN_GRID_GENERIC_NAME;
        this.loginIdContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LOGIN_GRID_CONTAINER;
        this.loginIdGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CH_PROD_COMP_LOGIN_GRID_GENERIC_NAME;
    }

    ngAfterViewInit(): void {
        this.initGridHelpers();
        this.initAttachmentBars();
        this.loadData();
        const adminDrawer = this.adminUiDrawer();
        if (this.domain.isFromChUIConfig && this.userData.isWebAdmin && adminDrawer) {
            adminDrawer.handleAdminUIPaneOpenClose("CHIdentificationParentId", false);
        }

        if (!isObjectNullOrEmpty(this.lang())) {
            this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        }

        if ( this.stateName.includes('chtypeuiconfig') ) {
            this.setLanguageFromUiConfiguration();
        }

        this.setEditorConfigClosureComments();
    }

    initGridHelpers(): void {
        const assignGrid = this.assignDataGrid();
        const traceGrid = this.traceDataGrid();
        const serialAssignGrid = this.serialAssignDataGrid();
        const loginIdGrid = this.loginIdDataGrid();
        const letterListGrid = this.letterListDataGrid();

        if (assignGrid) this.assignGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.assignGridContainer, this.assignGridGenericName, assignGrid.getGridInstance());
        if (traceGrid) this.traceGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.traceGridContainer, this.traceGridGenericName, traceGrid.getGridInstance());
        if (serialAssignGrid) this.serialAssignGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.serialAssignGridContainer, this.serialAssignGridGenericName, serialAssignGrid.getGridInstance());
        if (loginIdGrid) this.loginIdGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdContainer, this.loginIdGridGenericName, loginIdGrid.getGridInstance());
        if (letterListGrid) this.letterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.letterListGridContainer, this.letterListGridGenericName, letterListGrid.getGridInstance());
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
        }

        const serialAssignGrid = this.serialAssignDataGrid();
        if (serialAssignGrid) {
            GridHelper.updateGridColumns(serialAssignGrid, this.chProductComplaintService.getSerialAssignGridColumns(this.lang()));
        }
    }

    loadData ( ): void {
        // No need to check where it came from, chList always loads current record
        this.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        this.chRecord = !lodash.isEmpty(this.chData.chRecord) ? this.chData.chRecord : {};
        this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        this.chPwAdmin = this.domain.getPwadmin();
        this.preventAutoAllocateExistingLetters = false;
        if (this.chData && this.chData.chProductComplaint) {
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                this.chData.chProductComplaint[i].product.isTextRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isTextRevised = 'F';
                this.chData.chProductComplaint[i].product.isAttachmentRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isAttachmentRevised = 'F';
            }
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( this.chRecord && this.chRecord.chsn ) || this.domain.getIsStateFromChUIConfig() == true ) {
            this.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         this.warningMessage = this.lang().SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChDiscrep' ).modal( 'show' );
        //     }
        // }
        setTimeout( function () {
            this.dataLoading = false;
        }, 250 );
    }

    activate (): void {
        super.activate();
        this.initUISortingOptions();
        this.loadCHProductComplaintData();
    }

    warningClickOk (): void {
        this.doFocus(this.focusId);
    }

    clickOkWarnModal (): void {
        hideModal('#warningMessChDiscrep');
        if ( this.warningMessage == this.lang().SAVE_IDENTIFICATION_FIRST ) {
            // super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus(this.focusId);
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions (): void {
        let self = this;
        this.sortableOptionsCHDrawer.set({
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateChType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.CHDrawerView(), this.receiving, this.updateChType.bind(this));
            }
        });

        this.sortableOptionsGeneralView.set(this.getSortableOptionsProperties(this.generalView(), this.updateChType.bind(this)));
        this.sortableOptionsComplaintView.set(this.getSortableOptionsProperties(this.complaintView(), this.updateChType.bind(this)));
        this.sortableOptionsProductInfoView.set(this.getSortableOptionsProperties(this.productInfoView(), this.updateChType.bind(this)));
        this.sortableOptionsProductCommentView.set(this.getSortableOptionsProperties(this.productCommentView(), this.updateChType.bind(this)));
        this.sortableOptionsProblemDescriptionView.set(this.getSortableOptionsProperties(this.problemDescriptionView(), this.updateChType.bind(this)));

        if ( !this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E'
            || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer.set({
                "disabled": true
            });
            this.sortableOptionsGeneralView.set({
                "disabled": true
            });
            this.sortableOptionsComplaintView.set({
                "disabled": true
            });
            this.sortableOptionsProductInfoView.set({
                "disabled": true
            });
            this.sortableOptionsProductCommentView.set({
                "disabled": true
            });
            this.sortableOptionsProblemDescriptionView.set({
                "disabled": true
            });
        }
    }

    limitByCHQty(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        let limit: number = this.chRecord.chQtyCh;
        if ( this.chProductComplaint.product.lineQty > limit) {
            this.chProductComplaint.product.lineQty = limit;
        }
        if ( isNaN(this.chProductComplaint.product.lineQty) || this.chProductComplaint.product.lineQty < 0 ) {
            this.chProductComplaint.product.lineQty = null;
        }
    }

    initAttachmentBars (): void {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.problemAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.closureAttachmentSettings.set({
			"isViewOnly": true,
			"moduleType": "CH",
			"canInsertAttachment": true,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		});

        this.setupAttachBars( this.commentAttachSettings );
        this.setupAttachBars( this.problemAttachSettings );
        this.setupAttachBars( this.closureAttachmentSettings() )
    }

    setEmptyDataSourceIfNullAndDefaultValues ( generalView: TipQaUiElement[], complaintView: TipQaUiElement[], productInfoView: TipQaUiElement[], productCommentView: TipQaUiElement[],
        problemDescriptionView: TipQaUiElement[], CHDrawerView: TipQaUiElement[] ): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( generalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( complaintView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( productInfoView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( productCommentView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( problemDescriptionView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( CHDrawerView );
    }

    dataModified (): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        if ( this.chRecord.chsn ) {
            this.domain.isChUpdating.set(true);
            //Lock the record
            super.lockChRecord(this.chRecord.chsn);
        }
    }

    drilldownRevisedBy () {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.showInfoDrillDown(this.lang().REVISED_BY, {
            drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chProductComplaint.product.whoModified,
            businessUnit: this.chProductComplaint.product.businessUnit
        });
    }

    drilldownSupervisor () {
        this.showInfoDrillDown(this.lang().WORK_SUPERVISOR, {
            drilldownType:  INFO_DRILLDOWN_TYPE.SUPERVISOR,
            drilldownValue: this.chProductComplaint.product.workSupervisor,
            businessUnit: this.chProductComplaint.product.businessUnit
        });
    }

    isElementValid(element: TipQaUiElement): void {
        $log.info("isElementValid --> " + element);

        if (element.isRequired && element.isCustomElement && this.customElementData && ((element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F')
         || isNullOrEmpty(this.customElementData[element.bindValue]))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", element.label ? element.label : this.lang()[element.displayLabelID]);
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields(): boolean {
        this.validData = true;
        this.focusId = "";

        this.generalView().forEach( (element) => {
            this.isElementValid(element);
        });

        this.complaintView().forEach( (element) => {
            this.isElementValid(element);
        });

        this.productInfoView().forEach( (element) => {
            this.isElementValid(element);
        });

        this.productCommentView().forEach( (element) => {
            this.isElementValid(element);
        });

        this.problemDescriptionView().forEach( (element) => {
            this.isElementValid(element);
        });

        if (!this.validData) {
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    defaultUiFields (): void {
        this.CHDrawerView.set([
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            }
        ]);
        this.generalView.set([
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName": "chProductComplaint.product",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this,
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "lineQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "lineQty",
                "drawRedBorder":           false,
                "numMinValue":             0,
                "ngBlurEvent":             this.limitByCHQty.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            }
    ]);

        this.productInfoView.set([
            {
                "id":                      "workOrder",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "workOrder",
                "ngBlurEvent":             this.workOrderModified.bind(this),
                "ngClickEvent":            this.openWorkOrderFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isAddButtonEnable":       false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_ORDER"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "partNumber",
                "ngClickEvent":            this.insertPartNumber.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":             "partDescription",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "drawRedBorder":  false,
                "isReadOnly":     true, // never editable
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":      "partDescription",
                "helpdoc_key":    "PART_DESCRIPTION"
            },
            {
                "id":             "casn",
                "elementType":    "input",
                "displayLabelID": "CANUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":      "casn",
                // "ngChangeEvent": "handleCaChange",
                // "ngClickEvent":  "handleCaSearch",
                "helpdoc_key":    "CA_NUMBER"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":      "caStatus",
                // "ngChangeEvent": "handleCaChange",
                // "ngClickEvent":  "handleCaSearch",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":                      "manufactureSite",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER_SITE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "manufactureSite",
                "ngClickEvent":            this.openManufacturingSiteFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_SITE"
            },
            {
                "id":                      "locateCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "locateCode",
                "ngClickEvent":            this.openLocationFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "workSupervisor",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openworkSupervisorFindForm.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownSupervisor.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                      "deviceType",
                "elementType":             "input",
                "displayLabelID":          "DEVICE_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "deviceType",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DEVICE_TYPE"
            },
            {
                "id":                      "productModelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "productModelNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "lotNumber",
                "elementType":             "input",
                "displayLabelID":          "LOT_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "lotNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_CODE"
            },
            {
                "id":                      "other",
                "elementType":             "input",
                "displayLabelID":          "OTHER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "other",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OTHER"
            },
            {
                "id":                      "supplierPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "supplierPartNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openSupPartFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openMfgPartFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MFG_PART_NUMBER"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "contract",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngBlurEvent":             this.contractChanged.bind(this),
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "project",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openProjectFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngBlurEvent":             this.projectChanged.bind(this),
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "returnAuthNumber",
                "elementType":             "input",
                "displayLabelID":          "RMA_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "returnAuthNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RMA_NUMBER"
            },
            {
                "id":                      "toBeReturned",
                "elementType":             "checkbox",
                "displayLabelID":          "TO_BE_RETURNED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "toBeReturned",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TO_BE_RETURNED"
            },
            {
                "id":                      "dateExpectReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_EXPECTED_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "dateExpectReturn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXPECTED_RETURN"
            },
            {
                "id":                      "dateActualReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_ACTUAL_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "dateActualReturn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_ACTUAL_RETURN"
            },
            {
                "id":                      "orgSalesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "orgSalesOrderNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "orgSalesLineItemNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "orgSalesLineItemNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "invoiceDocNumber",
                "elementType":             "input",
                "displayLabelID":          "INVOICE_DOCUMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "invoiceDocNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INVOICE_DOCUMENT_NUMBER"
            },
            {
                "id":                      "customerQarNumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_QAR_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "customerQarNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_QAR_NUMBER"
            },
            {
                "id":                      "value",
                "elementType":             "number",
                "displayLabelID":          "VALUE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "value",
                "ngChangeEvent":           this.dataModified.bind(this),
                "numMinValue":             0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "integerLen":              10,
                "floatLen":                2,
                "helpdoc_key":             "VALUE"
            },
            {
                "id":                      "quantityShipped",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_SHIPPED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "quantityShipped",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_SHIPPED"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            }
        ]);

        this.productCommentView.set([
            {
                "id":                      "commentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSource":              this.chProductComplaint.product,
                "dataSourceName":          "chProductComplaint.product",
                "bindValue":               "commentsText",
                "attachmentSettings":      this.commentAttachSettings,
                "attachmentSaveEvent":     this.saveCommentAttachments.bind(this),
                "ngChangeEvent":           this.updateCommentsText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChProduct.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
    ]);

        this.problemDescriptionView.set([
            {
                "id":                      "eventProblemDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "EVENT_PROBLEM_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "eventProblemDescription",
                "attachmentSettings":      this.problemAttachSettings,
                "attachmentSaveEvent":     this.saveProblemAttachments.bind(this),
                "ngChangeEvent":           this.updateProblemText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChProduct.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EVENT_PROBLEM_DESCRIPTION"
            }
    ]);

        this.complaintView.set([
            {
                "id":                "dateOfIncident",
                "elementType":       "date",
                "displayLabelID":    "DATE_OF_INCIDENT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSource":        this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":         "dateOfIncident",
                "ngChangeEvent":     this.dataModified.bind(this),
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_INCIDENT"
            },
            {
                "id":                "dateShipped",
                "elementType":       "date",
                "displayLabelID":    "DATE_SHIPPED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSource":        this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":         "dateShipped",
                "ngChangeEvent":     this.dataModified.bind(this),
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_SHIPPED"
            },
            {
                "id":                "elapsedTimeIndicator",
                "elementType":       "input",
                "displayLabelID":    "ELAPSED_TIME_DAYS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "dataSource":        this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":         "elapsedTimeIndicator",
                "ngChangeEvent":     this.dataModified.bind(this),
                "drawRedBorder":     false,
                "helpdoc_key":       "ELAPSED_TIME_INDICATOR"
            },
            {
                "id":                "dateWarrantyExp",
                "elementType":       "date",
                "displayLabelID":    "DATE_WARRANTY_EXPIRES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSource":        this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":         "dateWarrantyExp",
                "ngChangeEvent":     this.dataModified.bind(this),
                "drawRedBorder":     false,
                "helpdoc_key":       "DATE_WARRANTY_EXPIRES"
            },
            {
                "id":                      "eventLocation",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "EVENT_LOCATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "eventLocation",
                "dropdownselection":       "eventLocationList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "codePropertyName":        "eventLocation",
                "descriptionPropertyName": "eventLocDesc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EVENT_LOCATION"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":               "programCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openProgramFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "complaintCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COMPLAINT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "complaintCodeList",
                "bindValue":               "complaintCode",
                "codePropertyName":        "complaintCode",
                "descriptionPropertyName": "complaintDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "COMPLAINT_CODE"
            },
            {
                "id":                      "productGroup",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "productGroupList",
                "bindValue":               "productGroup",
                "codePropertyName":        "productGroup",
                "descriptionPropertyName": "productGroupDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               16,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubGroup",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "productSubGroupList",
                "bindValue":               "productSubGroup",
                "codePropertyName":        "productSubgroup",
                "descriptionPropertyName": "productSubgroupDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "environment",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ENVIRONMENT_HEADER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "dropdownselection":       "environmentList",
                "bindValue":               "environment",
                "codePropertyName":        "environment",
                "descriptionPropertyName": "environmentDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ENVIRONMENT"
            },
            {
                "id":                "deviceSiteLoc",
                "elementType":       "input",
                "displayLabelID":    "DEVICE_SITE_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSource":        this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":         "deviceSiteLoc",
                "ngChangeEvent":     this.dataModified.bind(this),
                "drawRedBorder":     false,
                "helpdoc_key":       "DEVICE_SITE_LOCATION"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.chProductComplaint.complaint,
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.chProductComplaint.complaint,
                "dataSourceName":          "chProductComplaint.complaint",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            }
    ]);
        if ( !this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.generalView());
            uiLayoutUtils.disableValidationIcons(this.productInfoView());
            uiLayoutUtils.disableValidationIcons(this.productCommentView());
            uiLayoutUtils.disableValidationIcons(this.problemDescriptionView());
            uiLayoutUtils.disableValidationIcons(this.complaintView());
        }

        if (this.domain.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView(),
                ...this.productInfoView(),
                ...this.productCommentView(),
                ...this.problemDescriptionView(),
                ...this.complaintView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.chTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.chTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    handleChProductComplaintPartNumberBarcode (): void {
        this.handleBarcode( this.chProductComplaint.product.partNumber,
            value => {
                this.chProductComplaint.product.partNumber = value;
            },
            value => {
                this.chProductComplaint.product.serialNum = value;
            } );
    }

    // handleCaRemove () {
    //     if ( this.scope.currentNumber >= 0 && this.scope.currentNumber < this.chData.chProductComplaint.length && this.chProductComplaint.product.canumber ) {
    //         this.chProductComplaint.product.canumber = null;
    //         this.caChanged.add( this.scope.currentNumber );
    //         this.validateChProductComplaintData().then( () => {
    //             this.saveData();
    //         }, () => {
    //         } );
    //     }
    // }

    handleCaSearch (): void {
        this.correctiveActionFindFormComponent.loadComponent().then(correctiveActionFindForm => {
            if (this.chTypeObject.useTypeToCaTypeRel === 'T') {
                correctiveActionFindForm.showFindForm("CH", this.chTypeObject.typeCode, false);
            } else {
                correctiveActionFindForm.showFindForm("CH");
            }
        })
    }

    loadCHProductComplaintData (): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen (): void {
        if ( this.domain.isFromChUIConfig == false ) {
            // this.chProductComplaintData = this.domain.getChData();
            if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.chProductComplaint = this.getChProductComplaint( 0 );
            // this.checkModifyChProductComplaint();    //TODO - Rework
            // this.formatDate();
            if ( !lodash.isEmpty( this.chProductComplaint ) ) {
                this.currentNumber.set(0);
                this.letterHighest = this.getHighestChProductComplaint().product.chLetter;
                this.chProductComplaintOrig = lodash.cloneDeep(this.chProductComplaint);
                this.getAllocatedBasedOnLetterForProduct();
            } else {
                //Create one if no letter exist
                this.currentNumber.set(-1);
                this.creatingCH = true;
                this.clickAdd();
            }
        }
        this.formatDate();
        this.loadUILayoutChProductComplaint();
    }

    populateCodes (): void {
        if ( !lodash.isEmpty( this.chProductComplaint ) ) {
            this.chProductComplaint.complaint.complaintCodeList = this.chData.complaintCodes;
            this.chProductComplaint.complaint.environmentList = this.chData.environmentCodes;
            this.chProductComplaint.complaint.productGroupList = this.chData.productGroups;
            this.chProductComplaint.complaint.productSubGroupList = this.chData.productSubGroups;
            this.chProductComplaint.complaint.eventLocationList = this.chData.eventLocations;
            if (this.chProductComplaint.complaint.complaintCodeList) {
                this.chProductComplaint.complaint.complaintCodeList.sort((a, b) => (a.complaintCode > b.complaintCode) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.environmentList) {
                this.chProductComplaint.complaint.environmentList.sort((a, b) => (a.environment > b.environment) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.productGroupList) {
                this.chProductComplaint.complaint.productGroupList.sort((a, b) => (a.productGroup > b.productGroup) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.productSubGroupList) {
                this.chProductComplaint.complaint.productSubGroupList.sort((a, b) => (a.productSubgroup > b.productSubgroup) ? 1 : -1);
            }
            if (this.chProductComplaint.complaint.eventLocationList) {
                this.chProductComplaint.complaint.eventLocationList.sort((a, b) => (a.eventLocation > b.eventLocation) ? 1 : -1);
            }
        }
    }

    enableDisableTaskPlanButton (): void {
        this.taskPlanEnable = true;
        // if ( this.chType.activateDis == 'F' ) {
        //TODO: Chinmoy: Discussion: Did not find detailTaskPlanReq on product model
        // if ( ( this.chProductComplaint && this.chProductComplaint.product.detailTaskPlanReq == 'F' ) ) {
        //     this.taskPlanEnable = false;
        // } else if ( this.chProductComplaint.product.detailTaskPlanReq == 'T' ) {
        //     this.taskPlanEnable = true;
        // }
        // }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        // this.lookUpUIElementById.get(element).isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessForChType;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView().length; i++) {
                let hiddenElement = this.CHDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if ( !alreadyHidden ) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView.set(this.generalView().filter((el) => {
                    return el.id != element;
                }));
                this.complaintView.set(this.complaintView().filter((el) => {
                    return el.id != element;
                }));
                this.productInfoView.set(this.productInfoView().filter((el) => {
                    return el.id != element;
                }));
                this.productCommentView.set(this.productCommentView().filter((el) => {
                    return el.id != element;
                }));
                this.problemDescriptionView.set(this.problemDescriptionView().filter((el) => {
                    return el.id != element;
                }));
                this.CHDrawerView.update(view => [...view, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
        // ✨ Trigger refresh to notify tip-qa-ui components of property changes
        this.refreshDataSource.update(v => v + 1);
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("lineQty", "F", "O", this.chTypeObject.forceLotQty);
            this.setElementState("deviceType", "F", "O", this.chTypeObject.reqDeviceType);
            this.setElementState("productModelNum", "F", "O", this.chTypeObject.reqModelNumber);
            this.setElementState("lotNumber", "F", "O", this.chTypeObject.reqLotCode);
            this.setElementState("returnAuthNumber", "F", "O", this.chTypeObject.reqRmaNumber);
            this.setElementState("customerQarNumber", "F", "O", this.chTypeObject.reqCustQarNumber);
            this.setElementState("value", "F", "O", this.chTypeObject.reqValue);
            this.setElementState("locateCode", "F", this.chTypeObject.locationValidate, "F");
            this.setElementState("contract", "F", this.chTypeObject.contractValidate, "F");
            this.setElementState("project", "F", this.chTypeObject.projectValidate, "F");
            this.setElementState("workOrder", "F", this.chTypeObject.woValidate, "F");
            this.setElementState("partNumber", "F", this.chTypeObject.pnValidate, "F");
            this.setElementState("workSupervisor", this.chTypeObject.lockWorkSupervisorFld, this.chTypeObject.workSupervisorValidate, "F");
            this.setElementState("manufactureSite", "F", this.chTypeObject.manSiteValidate, "F");
            this.setElementState("programCode", "F", this.chTypeObject.programValidate, "F");

            this.setElementState("complaintCode", "F", this.chTypeObject.complaintValidate, "F");
            this.setElementState("environment", "F", this.chTypeObject.environmentCodeValidate, "F");
            this.setElementState("productGroup", "F", this.chTypeObject.productGroupValidate, "F");
            this.setElementState("productSubGroup", "F", this.chTypeObject.productSubGroupValidate, "F");
            this.setElementState("eventProblemDescription", "F", "O", (this.chTypeObject.reqEventDescription == "P") ? "T" : "F", "F");

            //     this.setElementState("defectQty", "F", "O", this.chTypeObject.forceDefectQty);
            //     this.setElementState("defectLocation", this.chTypeObject.lockDefLocFld, this.chTypeObject.defLocValidate, "F");
            //     this.setElementState("dispPn", this.chTypeObject.lockDispPnFld, this.chTypeObject.dispPnValidate, "F");
            //     this.setElementState("dispPnSn", this.chTypeObject.lockDispSnFld, this.chTypeObject.dispSnValidate, "F");
            //     this.setElementState("referenceDesignator", "F", this.chTypeObject.dispRefDesigValidate, this.chTypeObject.forceReferenceDesig);
            //     this.setElementState("commentsText", "F", "O", (this.chTypeObject.mustEnterNonconformDesc == "P") ? "T" : "F", this.chTypeObject.editChDescOnCreateTab);

            // // user can't edit Qty if it's traceable, they need to use allocate/deallocate screen
            // // however a line qty is ALWAYS required
            if ( this.chRecord ) {
                this.isChNonTraceable.set(this.chRecord.chSerials == 'F');
                // Skip the live-screen traceable read-only override in UI Config so Quantity's asterisk/red border reflects the saved forceLotQty
                if ( !this.domain.isFromChUIConfig ) {
                    let lineQtyReadOnly: string = this.isChNonTraceable() == false ? "T" : "F";
                    this.setElementState("lineQty", lineQtyReadOnly, "O", this.chTypeObject.forceLotQty);
                }
                this.setElementState("eventProblemDescription", "F", "O", (this.chTypeObject.reqEventDescription == "P") ? "T" : "F", "F");
                // this.problemAttachSettings.isViewOnly = readOnly === 'T' || this.getIsStatusViewOnly();
                // if ((this.chRecord.chStatus != 'WCL') && (this.chRecord.chStatus != 'CLS')) {
                //     let allowCaNumberEdit = this.chTypeObject.allowCaAssociation === 'T';
                //     this.setElementState("canumber", allowCaNumberEdit ? 'F' : 'T', 'O', 'F');
                //     this.lookUpUIElementById.canumber.showSearch = !this.lookUpUIElementById.canumber.isReadOnly;
                //     this.lookUpUIElementById.canumber.showRemove = allowCaNumberEdit && this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked;
                // }
            }
        } else {
            setTimeout(() => this.enableDisableFields());
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType( ): void {
        if (this.chTypeDomain && !this.chTypeDomain.isScreenReadOnly) {
            this.updateCustomElementValidations();
            this.chTypeObject.forceLotQty = this.lookUpUIElementById.get("lineQty").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqDeviceType = this.lookUpUIElementById.get("deviceType").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqModelNumber = this.lookUpUIElementById.get("productModelNum").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqLotCode = this.lookUpUIElementById.get("lotNumber").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqRmaNumber = this.lookUpUIElementById.get("returnAuthNumber").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqCustQarNumber = this.lookUpUIElementById.get("customerQarNumber").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqValue = this.lookUpUIElementById.get("value").forceRequired ? 'T' : 'F';
            this.chTypeObject.reqEventDescription = this.lookUpUIElementById.get("eventProblemDescription").forceRequired ? 'P' : 'M';
            this.chTypeObject.locationValidate = this.lookUpUIElementById.get("locateCode").validationType;
            this.chTypeObject.contractValidate = this.lookUpUIElementById.get("contract").validationType;
            this.chTypeObject.projectValidate = this.lookUpUIElementById.get("project").validationType;
            this.chTypeObject.woValidate = this.lookUpUIElementById.get("workOrder").validationType;
            this.chTypeObject.pnValidate = this.lookUpUIElementById.get("partNumber").validationType;
            this.chTypeObject.workSupervisorValidate = this.lookUpUIElementById.get("workSupervisor").validationType;
            this.chTypeObject.lockWorkSupervisorFld = this.lookUpUIElementById.get("workSupervisor").isLocked ? "T" : "F";
            this.chTypeObject.manSiteValidate = this.lookUpUIElementById.get("manufactureSite").validationType;
            this.chTypeObject.programValidate = this.lookUpUIElementById.get("programCode").validationType;

            this.chTypeObject.complaintValidate = this.lookUpUIElementById.get("complaintCode").validationType;
            this.chTypeObject.environmentCodeValidate = this.lookUpUIElementById.get("environment").validationType;
            this.chTypeObject.productGroupValidate = this.lookUpUIElementById.get("productGroup").validationType;
            this.chTypeObject.productSubGroupValidate = this.lookUpUIElementById.get("productSubGroup").validationType;

            this.chTypeDomain.recordEdited = true;
            // Reflect Required/Validate selections on the UI Config preview immediately (asterisk + red border) for all fields, same as the reload path
            this.enableDisableFields();
        }
        // self.chType.forceDefectQty = self.lookUpUIElementById.defectQty.forceRequired? "T" : "F";
        // self.chType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
        // self.chType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked? "T" : "F";
        // self.chType.dispPnValidate = self.lookUpUIElementById.dispPn.validationType;
        // self.chType.lockDispPnFld = self.lookUpUIElementById.dispPn.isLocked? "T" : "F";
        // self.chType.dispSnValidate = self.lookUpUIElementById.dispPnSn.validationType;
        // self.chType.lockDispSnFld = self.lookUpUIElementById.dispPnSn.isLocked? "T" : "F";
        // self.chType.dispRefDesigValidate = self.lookUpUIElementById.referenceDesignator.validationType;
        // self.chType.forceReferenceDesig = self.lookUpUIElementById.referenceDesignator.forceRequired? "T" : "F";
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() ];
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup( this.getCombinedArrayOfAllSection() );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent( this.getCombinedArrayOfAllSection(), this.updateChType.bind(this) );
    }

    getDefaultContacts (): void {
        if (this.chRecord && this.chRecord.chSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.complainthandlingservice.getSupplierDefaultContacts( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage("VIEW_PERSON_APPR_GRP"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if ( lodash.size(data.contactList) > 0 ) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if ( data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    process (): void {
        this.processClick = true;
        this.saveCustomElementsData(this.chProductComplaint.product ? this.chProductComplaint.product.chLetter : null);
        this.validateChProductComplaintData().then( () => {
            this.saveData().then( () => {
                this.validateQty().then( () => {
                    this.processToNextChStatus();
                }, () => {
                } );
            } );
        }, () => {
        } );
    }

    clickWarningYes (): void {
        if ( this.focusId == "commentsText" ) {
            this.userClickedOkayForChDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.get("commentsText").drawRedBorder = false;
        } else if ( this.focusId == "eventProblemDescription" ) {
            this.userClickedOkayForEventProblemWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.get("eventProblemDescription").drawRedBorder = false;
        }
        hideModal("#warningMessYesNoChDiscrep");
        this.focusId = '';
        this.validateChProductComplaintDataWithoutMemos().then( () => {
            this.saveData().then( () => {
            } );
        }, () => {
        } );
    }

    clickWarningNo (): void {
        if ( this.focusId == "commentsText" ) {
            let index = this.userClickedOkayForChDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChDescWarning.splice( index, 1 );
            }
        } else if ( this.focusId == "eventProblemDescription" ) {
            let index = this.userClickedOkayForEventProblemWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForEventProblemWarning.splice( index, 1 );
            }
        }
        hideModal("#warningMessYesNoChDiscrep");
        this.doFocus(this.focusId);
    }

    clickWarningYesValidation(): void {
        this.savedDataWarningMsgs = [];
        hideModal("#warningMessYesNoValidation");
        this.showNextWarningMessage();
    }

    clickWarningNoValidation() {
        hideModal("#warningMessYesNoValidation");
        this.doFocus(this.focusId);
    }

    isRequired ( element: TipQaUiElementId, value: any, message: string ): boolean {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById.get(element).isRequired && isNullOrEmpty( value ) ) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.chProductComplaint.product.chLetter;
            this.focusId = element as string;
            showModal("#warningMessChDiscrep");
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty ( element: TipQaUiElementId, value: any, message: string ): boolean {
        $log.info( "isRequiredQty" );
        if ( this.lookUpUIElementById.get(element).isRequired && ( isNullOrEmpty( value ) || value <= 0 ) ) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.chProductComplaint.product.chLetter;
            this.focusId = element as string;
            showModal("#warningMessChDiscrep");
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate (): void {
        //if ( this.scope.currentNumber != this.origIdx ) {
        this.updateViews();
        //}
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos (): Promise<any[]> {
        var promiseList = [];
        for ( let i = 0; i < this.chData.chProductComplaint.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        return Promise.all( promiseList ).then( function () {
            return [];
        } );
    }

    validateChProductComplaintData (): Promise<any> {
        // $log.info("validateChProductComplaintData");
        this.origIdx = this.currentNumber();
        let promise1 = this.preloadAllMemos();
        return new Promise<any>((resolve, reject) => {
            promise1.then( () => {
                this.validateChProductComplaintRequired( 0, resolve, reject );
            }, () => {
                reject("chProductComplaint not valid");
            } );

        })
    }

    validateChProductComplaintDataWithoutMemos (): Promise<any> {
        this.origIdx = this.currentNumber();
        return new Promise<any>((resolve, reject) => {
            setTimeout( () => {
                this.validateChProductComplaintRequired( 0, resolve, reject );
            }, 1 );
        })
    }

    validateChProductComplaintRequired ( index: number, resolve: Function, reject: Function ): void {
        if ( index < this.chData.chProductComplaint.length ) {
            this.currentNumber.set(index);
            this.chProductComplaint = this.getChProductComplaint( index );
            if ( this.isRequired( "locateCode", this.chProductComplaint.product.locateCode, this.lang().ENTER_VALID_LOCATION_CODE ) ) {
                // this.checkModifyChProductComplaint();
                reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "contract", this.chProductComplaint.product.contract, this.lang().ENTER_VALID_CONTRACT ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "project", this.chProductComplaint.product.project, this.lang().ENTER_VALID_PROJECT ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "workOrder", this.chProductComplaint.product.workOrder, this.lang().ENTER_VALID_WORK_ORDER ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequired( "partNumber", this.chProductComplaint.product.partNumber, this.lang().ENTER_VALID_PART_NUMBER ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            }

            // Validate customer-part relationship if parameter is enabled
            let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
            if (chTypeObj.useCustomerToPartRel === 'T' && this.chProductComplaint.product.partNumber) {
                // Perform synchronous-style validation using Promise
                this.domain.isSaving = true;
                this.validateCustomerPartRelation().then(isValid => {
                    if (!isValid) {
                        // Validation failed - isSaving already reset inside validateCustomerPartRelation().then()
                        reject("chProductComplaint validation failed - customer-part relationship invalid");
                        return;
                    } else {
                        // Validation passed, continue with next validation
                        this.continueValidationAfterCustomerPartCheck(index, resolve, reject);
                    }
                }).catch(() => {
                    this.domain.isSaving = false;
                    reject("chProductComplaint validation failed - customer-part relationship error");
                });
                return; // Exit here, validation will continue in callback
            }
            if ( this.isRequired( "programCode", this.chProductComplaint.complaint.programCode, this.lang().ENTER_VALID_PROGRAM_CODE ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            }
            if ( this.isRequiredQty( "lineQty", this.chProductComplaint.product.lineQty, this.lang().QUANTITY_REQUIRED ) ) {
                // this.checkModifyChProductComplaint();    //TODO
                reject( "chProductComplaint validation failed" );
                return;
            }
            if (this.isRequired("deviceType", this.chProductComplaint.product.deviceType, this.lang().ENTER_VALID_DEVICE_TYPE)) {
                reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("productModelNum", this.chProductComplaint.product.productModelNum, this.lang().ENTER_VALID_MODEL_NUMBER)) {
                reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("lotNumber", this.chProductComplaint.product.lotNumber, this.lang().ENTER_VALID_LOT_CODE)) {
                reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("customerQarNumber", this.chProductComplaint.product.customerQarNumber, this.lang().ENTER_VALID_QAR_NUMBER)) {
                reject("chProductComplaint validation failed");
                return;
            }
            if (this.isRequired("value", this.chProductComplaint.product.value, this.lang().ENTER_VALID_VALUE)) {
                reject("chProductComplaint validation failed");
                return;
            }

            if (this.isRequired("complaintCode", this.chProductComplaint.complaint.complaintCode, this.lang().PLEASE_ENTER_VALID_COMPLAINT_CODE_BEFORE_CONTINUING)) {
                reject("chEvaluation validation failed");
                return;
            }

            if ( this.lookUpUIElementById.get("lineQty").isRequired && this.chRecord.chQtyCh < this.chProductComplaint.product.lineQty) {
                this.lookUpUIElementById.get("lineQty").drawRedBorder = true;
                this.warningMessage = this.lang().CH_PRODUCT_LETTER_QTY_GREATER_THAN_LOT + ": " + this.chProductComplaint.product.chLetter;
                this.focusId = "lineQty";
                showModal("#warningMessChDiscrep");
                // this.checkModifyChProductComplaint();    //TODO
                this.checkViewUpdate();
                reject( "chProductComplaint validation failed" );
                return;
            }

            if ( this.isRequired( "commentsText", this.chProductComplaint.product.commentsText, this.lang().CH_DESC_REQUIRED ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            } else if ( this.chTypeObject.mustEnterNonconformDesc == "M" && isNullOrEmpty( this.chProductComplaint.product.commentsText ) ) {
                if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.get("commentsText").drawRedBorder = true;
                    this.warningMessage = this.lang().CH_DESC_NOT_ENTERED + ": " + this.chProductComplaint.product.chLetter;
                    this.currentLineIndex = index;
                    this.focusId = "commentsText";
                    showModal("#warningMessYesNoChDiscrep");
                    // this.checkModifyChProductComplaint();    //TODO
                    this.checkViewUpdate();
                    reject( "chProductComplaint validation failed" );
                    return;
                }
            }

            if ( this.lookUpUIElementById.get("eventProblemDescription").isVisible ) {
                if ( this.isRequired( "eventProblemDescription", this.chProductComplaint.complaint.eventProblemDescription, this.lang().CH_EVENT_PROBLEM_DESC_REQUIRED ) ) {
                    reject( "chProductComplaint validation failed" );
                    return;
                } else if ( this.chTypeObject.reqEventDescription == "P" && isNullOrEmpty( this.chProductComplaint.complaint.eventProblemDescription ) ) {
                    if ( !this.userClickedOkayForEventProblemWarning.includes( index ) ) {
                        this.lookUpUIElementById.get("eventProblemDescription").drawRedBorder = true;
                        this.warningMessage = this.lang().CH_EVENT_PROBLEM_DESC_NOT_ENTERED + ": " + this.chProductComplaint.complaint.chLetter;
                        this.currentLineIndex = index;
                        $( '#complaintTabId' ).trigger( 'click' );
                        this.focusId = "eventProblemDescription";
                        showModal("#warningMessYesNoChDiscrep");
                        // this.checkModifyChProductComplaint();       //TODO
                        this.checkViewUpdate();
                        reject( "chProductComplaint validation failed" );
                        return;
                    }
                }
            }

            if(!this.validateRequiredFields()){
                reject("chProductComplaint validation failed");
                return ;
            }

            this.validateChProductComplaintRequired( index + 1, resolve, reject );

            // If customer-part validation not needed, continue with remaining validations
            this.continueValidationAfterCustomerPartCheck(index, resolve, reject);

        } else {
            // let previousLetter = lodash.cloneDeep(this.chProductComplaint.product.chLetter);
            this.currentNumber.set(this.origIdx);
            this.chProductComplaint = this.getChProductComplaint( this.currentNumber() );
            // if( previousLetter != this.chProductComplaint.product.chLetter ) {
            this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
            // }
            // this.checkModifyChProductComplaint();   ////TODO
            this.updateViews();
            resolve( [] );
        }
    }

    validateQty (): Promise<any> {
        return new Promise<any>((resolve, reject) => {
            let chlinesQtyTotal: number = 0;
            if ( this.chRecord.chSerials != 'T' ) {
                //Do this for lot controlled and non serialized
                for ( let i = 0; i < this.chData.chProductComplaint.length;i++ ) {
                    chlinesQtyTotal = chlinesQtyTotal + this.chData.chProductComplaint[i].product.lineQty;
                }
                if ( chlinesQtyTotal < this.chRecord.chQtyCh ) {
                    this.warningMessage = this.getVariMessage("REVIEW_CORRECT_COMPLAINT_QUANTITY_DISCREPANCIES");
                    showModal("#warningMessChDiscrep");
                    reject( "qty not valid" );
                } else {
                    resolve( [] );
                }
            } else if ( this.chRecord.chSerials == 'T' ) {
                //Do this for serialized
                let params: ChBaseDTO = {
                    "chsn":         this.chRecord.chsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.chProductComplaintService.validateSerialAllotment( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            this.warningMessage = data.avaliableSerialNums + " " + this.getVariMessage("UNASSIGNED_SERIAL_NUMS") + " " + data.unassignedSerialNums + " " + this.getVariMessage("NOT_ALLOCATED");
                            showModal("#warningMessChDiscrep");
                            reject( "serial allotment not valid" );
                        } else {
                            resolve( [] );
                        }
                    } );
            } else {
                resolve( [] );
            }
        })
    }

    saveData ( cleanup?: boolean ): Promise<any> {
        let self = this;
        if ( this.chRecord.chsn && this.chData.chProductComplaint.length > 0 ) {
            // this.chData.chProductComplaint[this.currentNumber()] = this.chProductComplaint as ChProductComplaintDTO;
            let chProductComplaintList = lodash.cloneDeep( this.chData.chProductComplaint );
            for ( let i = 0; i < chProductComplaintList.length; i++ ) {
                chProductComplaintList[i].product.dateExpectReturn = dateToFrmtDate( chProductComplaintList[i].product.dateExpectReturn );
                chProductComplaintList[i].product.dateActualReturn = dateToFrmtDate( chProductComplaintList[i].product.dateActualReturn );
                chProductComplaintList[i].complaint.dateOfIncident = dateToFrmtDate( chProductComplaintList[i].complaint.dateOfIncident );
                chProductComplaintList[i].complaint.dateShipped = dateToFrmtDate( chProductComplaintList[i].complaint.dateShipped );
                chProductComplaintList[i].complaint.dateWarrantyExp = dateToFrmtDate( chProductComplaintList[i].complaint.dateWarrantyExp );
                chProductComplaintList[i].complaint.lineQty = chProductComplaintList[i].product.lineQty;
            }

            let params: ChProductComplaintListDTO = {
                "chProductComplaint": chProductComplaintList,
                "chsn":               this.chRecord.chsn,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
            };
            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
                return Promise.resolve([]);
            } else {
                this.updateMemosTextForLetter();
                return firstValueFrom(this.chProductComplaintService.saveChProductComplaint( params ))
                    .then( data => {
                        this.domain.isSaving = false;
                        $log.info( 'Received: ', data );
                        let message = data.message;
                        if ( message ) {
                            this.warningMessage = this.getVariMessage(message);
                            this.cdr.markForCheck();
                            showModal("#warningMessChDiscrep");
                        } else {
                            this.updateDmWhereUsedList();
                            self.chData.chProductComplaint = data.chProductComplaint;
                            self.domain.chData.chProductComplaint = data.chProductComplaint;
                            self.chProductComplaint = self.getChProductComplaint( self.currentNumber() );
                            self.resetMemoTextFlags();
                            // this.checkModifyChProductComplaint();   //TODO - Need to implement
                            self.dataLoading = true;
                            this.chDataWasSaved();
                            self.updateHeaderComplaintDate(self.chProductComplaint);
                            this.textLoadedSet.clear();
                            this.investTextLoadedSet.clear();
                            self.updateViews();
                            setTimeout( function () {
                                self.dataLoading = false;
                            }, 250 );
                            if ( !self.processClick ) {
                                self.checkFromState();
                            }
                            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyCompPop == 'T' && this.chTypeObject.typeCompPopup == 83) : false;
                            if ((this.addedNewLine || this.domain.firstLetterAdded) && isAutoDisplayPopup83) {
                                this.openPopup83(false, this.chRecord, (this.chTypeObject.frcCmpltCompPop === 'T') ? true : false, this.chProductComplaint.product.chLetter);
                                this.domain.firstLetterAdded = false;
                            }
                            this.addedNewLine = false;
                            this.chDataCopy = lodash.cloneDeep(this.chData);
                        }
                        return [];
                    } );
            }
        } else {
            this.domain.isSaving = false;
            return Promise.resolve([]);
        }
    }

    checkFromState (): void {
        if ( this.siState == "/app/sourceinspection/sourcenccriteriaselect" ) {
            this.navigate(['/app/sourceinspection/sourceresults']);
        } else if ( this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate" ) {
            this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
        } else if ( this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult" ) {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectresult']);
        }
    }

    processToNextChStatus (): void {
        let self = this;
        $log.info('[CH Process] Starting processToNextChStatus for CHSN:', this.chRecord.chsn, 'Current Status:', this.chRecord.chStatus);

        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };

        $log.info('[CH Process] Fetching next status assignee with params:', params);
        this.chProductComplaintService.getNextStatusAssignTo( params ).subscribe( data => {
            $log.info('[CH Process] Next status assignee response:', data);
            if ( data.message ) {
                self.warningMessage = this.getVariMessage(data.message);
                showModal("#warningMessChDiscrep");
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.chRecord.chWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        let params2: ApprovalGroupRequestDTO = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.chProductComplaintService.getApprovalData( params2 )
                            .subscribe( result => {
                                if ( result.message ) {
                                    this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        showModal("#loginIdModal");
                                    } else {
                                        self.chRecord.chWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    loginIdModalClickOk (): void {
        this.chRecord.chWhoResp = this.assignToTemp;
        hideModal("#loginIdModal");
        this.processToNextStatus();
    }

    loginIdModalClickCancel (): void {
        this.assignToTemp = null;
        hideModal("#loginIdModal");
    }

    processToNextStatus (): void {
        let self = this;

        // Set processing flag to show loading spinner
        this.domain.isProcessing = true;
        $log.info('[CH Process] Starting processToNextStatus for CHSN:', this.chRecord.chsn, 'chWhoResp:', this.chRecord.chWhoResp, 'isProcessing:', this.domain.isProcessing);

        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "chWhoResp":                  this.chRecord.chWhoResp,
            "userAcceptedAllWarnings":    this.userAcceptedAllWarnings
        };

        $log.info('[CH Process] Calling processToNextChStatus API with params:', params);
        this.chProductComplaintService.processToNextChStatus( params )
            .subscribe(
                data => {
                    $log.info('[CH Process] processToNextChStatus API response received:', data);

                    // Validate response structure
                    if (!data) {
                        $log.error('[CH Process] Received null or undefined response');
                        self.domain.isProcessing = false;
                        this.messageDialogBoxService.show(
                            this.getVariMessage('PROCESS_FAILED_INVALID_RESPONSE'),
                            MESSAGE_DIALOG_BOX.OK
                        );
                        return;
                    }

                    if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        $log.error('[CH Process] Validation error received:', data.message);
                        self.domain.isProcessing = false;
                        this.handleValidationErrors(data.message);
                    } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.messageDialogBoxService.show(this.getVariMessage("IP_MOD_LINK_CAN_NOT_BE_COMPLETED"), MESSAGE_DIALOG_BOX.OK);
                    }
                    if ( data.isCreateApprovalGroup ) {
                        self.domain.isProcessing = false;
                        $log.info('[CH Process] Approval group creation required, clearing isProcessing flag');
                        this.domain.thisContext = this;
                        this.domain.reassignFindFormSettings = {
                            fromModule: "CH_APPROVALS"
                        }
                        this.domain.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
                            this.isCreateApprovalGroup.set(data.isCreateApprovalGroup);
                            reassignFindForm.showPersonApprovalFindForm();
                        })
                    } else {
                        // Validate chRecord exists in response
                        if (!data.chRecord) {
                            $log.error('[CH Process] Response missing chRecord:', data);
                            self.domain.isProcessing = false;
                            this.messageDialogBoxService.show(
                                this.getVariMessage('PROCESS_FAILED_INVALID_RESPONSE'),
                                MESSAGE_DIALOG_BOX.OK
                            );
                            return;
                        }

                        $log.info('[CH Process] Process successful, refreshing CH record');

                        // Store old status for verification
                        const oldStatus = self.chRecord.chStatus;
                        $log.info('[CH Process] Old status before refresh:', oldStatus);

                        let reqParams: ChRecordGetRequestDTO = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.chProductComplaintService.getChRecord( reqParams )
                            .subscribe( chData => {
                                if ( chData.message ) {
                                    $log.error('[CH Process] Error refreshing CH record:', chData.message);
                                    this.messageDialogBoxService.show(this.getVariMessage(chData.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    $log.info('[CH Process] CH record refreshed successfully:', chData);

                                    self.domain.setChData( chData );
                                    this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                                    self.chRecord = chData.chRecord;
                                    this.setHeaderInfo(this.chRecord);

                                    const newStatus = self.chRecord.chStatus;
                                    $log.info('[CH Process] Status after refresh - Old:', oldStatus, 'New:', newStatus);

                                    // Verify status actually changed
                                    if (oldStatus === newStatus) {
                                        $log.warn('[CH Process] WARNING: Status did not change! Old:', oldStatus, 'New:', newStatus);
                                        self.domain.isProcessing = false;
                                        this.messageDialogBoxService.show(
                                            this.getVariMessage('PROCESS_STATUS_NOT_CHANGED') || 'Processing completed, but status was not changed. Please verify the CH configuration.',
                                            MESSAGE_DIALOG_BOX.OK
                                        );
                                        return;
                                    }

                                    $log.info('[CH Process] Status changed successfully from', oldStatus, 'to', newStatus);

                                    // this.eraseRedBorders();
                                    this.userAcceptedAllWarnings = false;
                                    if ( self.chRecord.chStatus == 'SPR' || self.chRecord.chStatus == 'WPD' ) {
                                        let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyCompPop == 'T' && self.chRecord.chStatus == 'WPD' && this.chTypeObject.typeCompPopup == 83) : false;
                                        $log.info('[CH Process] Navigating to chproductcomplaint for status:', self.chRecord.chStatus);
                                        super.navigateToPage('chproductcomplaint', { "autoDisplayPopup83": isAutoDisplayPopup83 }, true);
                                        // Dispatch event so other components can refresh (stay-on-page path only)
                                        self.domain.dispatchEvent('CH_RECORD_CHANGED');
                                        $log.info('[CH Process] Dispatched CH_RECORD_CHANGED event');
                                    } else {
                                        $log.info('[CH Process] Calling changeState for status:', self.chRecord.chStatus);
                                        self.changeState();
                                    }

                                    // Log success message (UI feedback is provided by status change and navigation)
                                    const statusLabel = this.getVariMessage(self.chRecord.chStatus) || self.chRecord.chStatus;
                                    const successMessage = 'Complaint Handling has been successfully processed to status: ' + statusLabel;
                                    $log.info('[CH Process] Success:', successMessage);

                                    // Clear processing flag after successful completion
                                    self.domain.isProcessing = false;
                                    $log.info('[CH Process] Process completed successfully, isProcessing set to false');

                                    if ( self.userData.restrictSupplier ) {
                                        self.getDefaultContacts();
                                    }
                                }
                            } );
                    }
                    }
                },
                error => {
                    // HTTP error handling
                    $log.error('[CH Process] HTTP error during processToNextChStatus:', error);
                    self.domain.isProcessing = false;
                    $log.info('[CH Process] Error occurred, isProcessing set to false');

                    let errorMessage = 'PROCESS_FAILED_NETWORK_ERROR';

                    if (error.status === 0) {
                        // Network error or CORS issue
                        errorMessage = 'PROCESS_FAILED_NETWORK_ERROR';
                    } else if (error.status >= 500) {
                        // Server error
                        errorMessage = 'PROCESS_FAILED_SERVER_ERROR';
                    } else if (error.status === 401 || error.status === 403) {
                        // Authorization error
                        errorMessage = 'PROCESS_FAILED_UNAUTHORIZED';
                    } else if (error.status === 408 || error.name === 'TimeoutError') {
                        // Timeout error
                        errorMessage = 'PROCESS_TIMEOUT';
                    }

                    this.messageDialogBoxService.show(
                        this.getVariMessage(errorMessage),
                        MESSAGE_DIALOG_BOX.OK
                    );
                }
            );
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors: any = JSON.parse(message);
            let str: string = "";
            let errorMsg: string = "";
            let letterHavingError: string = null;
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    this.lookUpUIElementById.get(errors[i].fieldName).drawRedBorder = true;
                    str = this.getVariMessage("ENTER_VALID_VARIABLE");
                    errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get(errors[i].fieldName).displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                        letterHavingError = errors[i].letter;
                    }
                } else {
                    this.savedDataWarningMsgs.push({ "fieldName": errors[i].fieldName, "letter": errors[i].letter });
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
                //Show the letter where validation failed
                this.currentLineIndex = this.getNumberFromLetter(letterHavingError);
                this.currentNumber.set(lodash.cloneDeep(this.currentLineIndex));
                this.chProductComplaint = this.getChProductComplaint( this.currentNumber() );
                this.checkViewUpdate();
            } else {
                // If there are Warnings, user must accept them to continue
                if (lodash.size(this.savedDataWarningMsgs) > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage(): boolean {
        if (this.savedDataWarningMsgs.length) {
            this.invalidField = this.savedDataWarningMsgs[0];
            //Show the letter where validation failed
            this.currentLineIndex = this.getNumberFromLetter(this.invalidField.letter);
            this.currentNumber.set(lodash.cloneDeep(this.currentLineIndex));
            this.chProductComplaint = this.getChProductComplaint( this.currentNumber() );
            this.checkViewUpdate();
            this.focusId = this.invalidField.fieldName;
            let notFoundFieldLabels: string[] = [];
            this.savedDataWarningMsgs.forEach(field => {
                notFoundFieldLabels.push(this.lang()[this.lookUpUIElementById.get(field.fieldName).displayLabelID]);
            });
            this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
            showModal("#warningMessYesNoValidation");
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.process();
            return true;
        }
    }

    changeState (): void {
        $log.info('[CH Process] changeState called for status:', this.chRecord.chStatus);

        if ( this.chRecord.chStatus == 'WE' ) {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyEvalPop == 'T' && this.chTypeObject.typeEvalPopup == 83) : false;
            $log.info('[CH Process] Navigating to chevaluation for WE status');
            super.navigateToPage('chevaluation', { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyCaPop == 'T' && this.chTypeObject.typeCaPopup == 83) : false;
            $log.info('[CH Process] Navigating to chcausecorrectiveaction for WCA status');
            super.navigateToPage( 'chcausecorrectiveaction' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else if ( this.chRecord.chStatus == 'WA' ) {
            $log.info('[CH Process] Navigating to chapprovals for WA status');
            super.navigateToPage( 'chapprovals', {}, true );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyClsPop == 'T' && this.chTypeObject.typeClsPopup == 83 && this.chRecord.chStatus == 'WCL') : false;
            $log.info('[CH Process] Navigating to chclosure for WCL/CLS status');
            super.navigateToPage( 'chclosure' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        } else {
            $log.warn('[CH Process] Unknown status for navigation:', this.chRecord.chStatus);
        }
    }

    setActiveRecord ( index: number ): void {
        this.currentNumber.set(index);
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly() ) {
            this.chProductComplaint = this.getChProductComplaint( index );
            this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
            // this.checkModifyChProductComplaint();    ////TODO - Need to implement
            this.updateHeaderComplaintDate(this.chProductComplaint);
            this.getAllocatedBasedOnLetterForProduct();
            this.updateViews();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateChProductComplaintData( () => {
            this.saveData().then( () => {
                this.chProductComplaint = this.getChProductComplaint( index );
                this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
                // this.checkModifyChProductComplaint();    //TODO - Need to implement
                this.getAllocatedBasedOnLetterForProduct();
                this.updateHeaderComplaintDate(this.chProductComplaint);
                this.updateViews();
            } );
            //}, () => {
            //} );
        }
    }

    clickPrevious (): void {
        // $log.info('clickPrevious');
        if ( this.currentNumber() <= 0 ) {
            return;
        }

        let index: number = this.currentNumber() - 1;
        this.setActiveRecord( index );
    }

    clickNext (): void {
        // $log.info('clickNext');
        if ( this.currentNumber() < 0 || this.currentNumber() >= 701 || this.currentNumber() >= this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }
        let index = this.currentNumber() + 1;
        this.setActiveRecord( index );
    }

    clickFirst (): void {
        // $log.info('clickFirst');
        if ( this.currentNumber() <= 0 ) {
            return;
        }

        this.setActiveRecord( 0 );
    }

    allowPrev(): boolean {
        return this.currentNumber() > 0;
    }

    allowNext(): boolean {
        return  this.chData && this.chData.chProductComplaint && this.currentNumber()  <  this.chData.chProductComplaint.length - 1;
    }

    clickLast (): void {
        $log.info( 'clickLast' );
        if ( this.currentNumber() < 0 || this.currentNumber() == 701 || this.currentNumber() == this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }

        let index: number = this.getNumberFromLetter( this.letterHighest );
        this.setActiveRecord( index );
    }

    clickAdd (addButtonClicked?): void {
        $log.info( 'clickAdd' );
        if ( this.letterHighest === 'ZZ' ) {
            this.warningMessage = this.lang().MAX_CH_LINES;
            showModal('#warningMessChDiscrep');
            return;
        }

        // this.validateChProductComplaintData().then( () => {
        this.saveData().then( () => {
            if (addButtonClicked) {
                this.addedNewLine = true;
            }
            this.addLine();
        } );
        //}, () => {
        //} );
    }

    canDeleteLetter (): boolean {
        return !this.isStatusViewOnly() && this.currentNumber() > -1 /**&& !this.hasDependency*/;
    }

    addLine (): void {
        this.currentNumber.set(this.currentNumber() != -1 ? this.getNumberFromLetter( this.letterHighest ) + 1 : 0);
        this.chProductComplaint = {};
        this.chProductComplaint.product = {
            "attachmentGrp":          0,
            "businessUnit":           this.userData.businessUnit,
            "casn":                   null,
            "chLetter":               this.getLetterFromNumber( this.currentNumber() ),
            "chLetterOrd":            null,
            "chProductPk":            0,
            "chProductStdPk":         0,
            "chsn":                   this.chRecord.chsn,
            "commentsText":           "",
            "contract":               "",
            "customerQarNumber":      "",
            "dateActualReturn":       null,
            "dateExpectReturn":       null,
            "dateModified":           null,
            "deviceType":             this.chTypeObject.dfltDeviceType ? this.chTypeObject.dfltDeviceType : "",
            "invoiceDocNumber":       "",
            "isAttachmentRevised":    "F",
            "isLetterDeleted":        "F",
            "isTextRevised":          "F",
            "lineQty":                0,
            "locateCode":             null,
            "lotNumber":              this.chTypeObject.dfltLotNumber ? this.chTypeObject.dfltLotNumber : "",
            "manufactureSite":        this.chTypeObject.dfltManufactureSite ? this.chTypeObject.dfltManufactureSite : "",
            "mfgPartNumber":          "",
            "orgSalesLineItemNumber": "",
            "orgSalesOrderNumber":    "",
            "other":                  "",
            "partNumber":             "",
            "productModelNum":        this.chTypeObject.dfltProductModelNum ? this.chTypeObject.dfltProductModelNum : "",
            "productMtsn":            0,
            "project":                "",
            "quantityShipped":        null,
            "returnAuthNumber":       "",
            "revision":               1,
            "serialNum":              null,
            "supplierPartNumber":     "",
            "toBeReturned":           "T",
            "value":                  null,
            "whoModified":            this.userData.loginId,
            "workOrder":              "",
            "workSupervisor":         ""
        };
        this.chProductComplaint.complaint = {
            "attachmentGrp":           0,
            "businessUnit":            this.userData.businessUnit,
            "chComplaintPk":           0,
            "chComplaintStdPk":        0,
            "chLetter":                this.getLetterFromNumber( this.currentNumber() ),
            "chLetterOrd":             null,
            "chsn":                    this.chRecord.chsn,
            "complaintCode":           "",
            "dateModified":            null,
            "dateOfIncident":          null,
            "dateShipped":             null,
            "dateWarrantyExp":         null,
            "deviceSiteLoc":           this.chTypeObject.dfltDeviceSiteLoc ? this.chTypeObject.dfltDeviceSiteLoc : "",
            "elapsedTimeIndicator":    null,
            "environment":             null,
            "eventLocation":           this.chTypeObject.dfltEventLocation ? this.chTypeObject.dfltEventLocation : "",
            "eventProbMtsn":           0,
            "eventProblemDescription": null,
            "isAttachmentRevised":     "F",
            "isLetterDeleted":         "F",
            "isPopupRevised":          "F",
            "isTextRevised":           "F",
            "lineQty":                 0,
            "popupComplete":           "F",
            "productGroup":            null,
            "productSubGroup":         null,
            "programCode":             null,
            "revision":                1,
            "whoModified":             this.userData.loginId
        };
        // if ( this.chType.autofillChdescWithSummary == 'T' && this.chProductComplaint.product.chLetter == 'A' ) {
        //     this.chProductComplaint.product.commentsText = this.chRecord.chSummary;
        //     this.chProductComplaint.product.isTextRevised = 'T';
        // }
        if ( this.chTypeObject.forceCcPre ) {
            this.chProductComplaint.product.causeCode = this.chTypeObject.forceCcPre;
        }
        if ( this.chTypeObject.forceDisPre ) {
            this.chProductComplaint.product.disposition = this.chTypeObject.forceDisPre;
        }
        if ( this.chTypeObject.forceProcessPre ) {
            this.chProductComplaint.product.processCode = this.chTypeObject.forceProcessPre;
        }
        this.chData.chProductComplaint.push( this.chProductComplaint as ChProductComplaintDTO);
        this.letterHighest = this.chProductComplaint.product.chLetter;
        this.customElementData = {};
        this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
        // this.checkModifyChProductComplaint();       //TODO - Need to implement
        this.getAllocatedBasedOnLetterForProduct();
        this.updateViews();
        this.creatingCh = false;
        this.domain.isChUpdating.set(true);
        this.domain.shouldAutoAllocateSerial = true;
        this.preventAutoAllocateExistingLetters = true;
    }

    clickDelete (confirm?: boolean): void {
        $log.info( 'clickDelete' );
        if ( this.currentNumber() != this.getNumberFromLetter( this.letterHighest ) ) {
            this.messageDialogBoxService.show(this.getVariMessage("LETTER_DELETE_WARNING"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if ( !confirm ) {
            this.warningMessage = this.lang().CH_DELETE_LETTER_CONFIRMATION;
            showModal("#warningMessYesNoDeleteLetter");
            return;
        } else {
            hideModal("#warningMessYesNoDeleteLetter");
        }

        // Refresh current letter from array to ensure lineQty is current after any deallocations
        this.chProductComplaint = this.getChProductComplaint( this.currentNumber() );

        // Block deletion if letter still has serial numbers allocated (QTY > 0)
        const letterQty = this.chProductComplaint.product.lineQty || 0;

        if ( letterQty > 0 ) {
            // User must deallocate all serial numbers before deleting the letter
            this.messageDialogBoxService.show(this.lang().DEALLOCATE_SERIAL_NUMBERS_BEFORE_DELETE_LETTER, MESSAGE_DIALOG_BOX.OK);
            return;
        }

        // QTY=0, allow deletion (evaluation data remains intact)
        if ( this.currentNumber() > -1 ) {
            this.chData.chProductComplaint.splice( this.currentNumber(), 1 );
            if ( this.currentNumber() > 0 ) {
                this.currentNumber.set(this.currentNumber() - 1);
            }
            this.chProductComplaint = this.getChProductComplaint( this.currentNumber() );

            // Check if there are no more letters after deletion
            if ( !lodash.isEmpty( this.chProductComplaint ) ) {
                this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
                this.letterHighest = (this.getHighestChProductComplaint().product && this.getHighestChProductComplaint().product.chLetter) ? this.getHighestChProductComplaint().product.chLetter : '';
                // this.checkModifyChProductComplaint();    //TODO - Need to implement
                this.updateViews();
                this.saveData();
                this.getAllocatedBasedOnLetterForProduct();
                this.enableDisableFields();
            } else {
                // Save empty array to backend to clean up orphaned serial products
                let params: ChProductComplaintListDTO = {
                    "chProductComplaint": [],
                    "chsn":               this.chRecord.chsn,
                    "businessUnit":       this.userData.businessUnit,
                    "loginId":            this.userData.loginId
                };

                firstValueFrom(this.chProductComplaintService.saveChProductComplaint(params))
                    .then(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#warningMessChDiscrep");
                        } else {
                            // Update local data with backend response
                            this.chData.chProductComplaint = data.chProductComplaint;
                            this.domain.chData.chProductComplaint = data.chProductComplaint;
                            // Reset to no letter selected - clear all letter data
                            this.currentNumber.set(-1);
                            this.chProductComplaint = {
                                product: { chLetter: '' },
                                complaint: {}
                            };
                            this.letterHighest = '';
                            this.updateViews();
                        }
                    });
            }
        }
    }

    clickCancel (): void {
        $log.info( 'clickCancel' );
        this.chProductComplaint = this.chData.chProductComplaint[this.currentNumber()] = lodash.cloneDeep(this.chProductComplaintOrig) as ChProductComplaintDTO;
        this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
        // this.checkModifyChProductComplaint();    //TODO - Need to implement
        this.updateViews();
        this.addedNewLine = false;
    }

    // checkModifyChProductComplaint(): void {
    //     if (this.chProductComplaint) {
    //         this.hasDependency = true;
    //         this.enableDisableFields();
    //         let params = {
    //             "chsn":         this.chRecord.chsn,
    //             "businessUnit": this.chRecord.businessUnit,
    //             "chLetter":     this.chProductComplaint.product.chLetter
    //         };
    //         this.chProductComplaintService.checkModifyChProductComplaint(params).then(data => {
    //             this.hasDependency = !data.modifiable;
    //             this.enableDisableFields();
    //         });
    //     } else {
    //         setTimeout(() => checkModifyChProductComplaint(), 0);
    //     }
    // }

    getLetterFromNumber ( currentNumber: number ): string {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter: string = '';
        let secondLetter: string = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getNumberFromLetter ( letter: string ): number  {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestChProductComplaint (): ChProductComplaintDTO {
        if ( this.chData.chProductComplaint && this.chData.chProductComplaint.length > 0 ) {
            let largestChProductComplaintIndex = 0;
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                if ( this.getNumberFromLetter( this.chData.chProductComplaint[i].product.chLetter ) > this.getNumberFromLetter( this.chData.chProductComplaint[largestChProductComplaintIndex].product.chLetter ) ) {
                    largestChProductComplaintIndex = i;
                }
            }
            return this.chData.chProductComplaint[largestChProductComplaintIndex];
        }
        return {};
    }

    objectIsEmpty ( obj ): boolean {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    updateViews (): void {
        $log.info( 'updateViews' );
        this.chProductComplaintOrig = lodash.cloneDeep(this.chProductComplaint);
        this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        this.getAllAttachments();
        if (this.chProductComplaint?.product && !this.domain.isChUpdating()) {
            super.getCaDetails(this.chProductComplaint.product.casn, this.chProductComplaint.product);
        }
        let promise1 = this.loadMemosForLine( this.currentNumber() );
        promise1.then( () => {
            this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() );
            this.updateUiElementDataSource();
        } );
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = this.getCombinedArrayOfAllSection();
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
        // ✨ Trigger refresh to notify all tip-qa-ui components that data has changed
        // This replaces the ngDoCheck behavior we removed from TipQaUiSignalComponent
        this.refreshDataSource.update(v => v + 1);
    }

    /** Convert all string date into javascript object to display in UI*/
    //TODO: Chinmoy: Discussion
    formatDate(): void {
        if (this.chProductComplaint && this.chProductComplaint.product) {
            this.chProductComplaint.product.dateExpectReturn = this.chProductComplaint.product.dateExpectReturn ? frmtDateToDate(this.chProductComplaint.product.dateExpectReturn) : null;
            this.chProductComplaint.product.dateActualReturn = this.chProductComplaint.product.dateActualReturn ? frmtDateToDate(this.chProductComplaint.product.dateActualReturn) : null;
            this.chProductComplaint.complaint.dateOfIncident = this.chProductComplaint.complaint.dateOfIncident ? frmtDateToDate(this.chProductComplaint.complaint.dateOfIncident) : null;
            this.chProductComplaint.complaint.dateShipped = this.chProductComplaint.complaint.dateShipped ? frmtDateToDate(this.chProductComplaint.complaint.dateShipped) : null;
            this.chProductComplaint.complaint.dateWarrantyExp = this.chProductComplaint.complaint.dateWarrantyExp ? frmtDateToDate(this.chProductComplaint.complaint.dateWarrantyExp) : null;
        }
    }

    updateMemosTextForLetter (): void {
        for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
            if ( this.chData.chProductComplaint[i].product.isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chProductComplaint[i].product.productMtsn, this.chData.chProductComplaint[i].product.commentsText );
            }
            if ( this.chData.chProductComplaint[i].complaint.isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chProductComplaint[i].complaint.eventProbMtsn, this.chData.chProductComplaint[i].complaint.eventProblemDescription );
            }
        }
    }

    loadMemosForLine ( lineIndex: number ): Promise<any> {
        if ( lineIndex > -1 && this.chData.chProductComplaint.length > lineIndex ) {
            let promise1 = this.loadCommentMemoTextForLetter( lineIndex );
            let promise2 = this.loadProblemDescMemoTextForLetter( lineIndex );
            return Promise.all( [ promise1, promise2 ] ).then( function () {
                return [];
            } );
        } else {
            return Promise.resolve([]);
        }
    }

    loadCommentMemoTextForLetter ( lineIndex: number ): Promise<any> {
        if ( !this.textLoadedSet.has( lineIndex ) ) {
            this.textLoadedSet.add( lineIndex );
            // ComplaintHandling Description
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chProductComplaint[lineIndex].product.productMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chProductComplaint[lineIndex].product.isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.chData.chProductComplaint[lineIndex].product.productMtsn !== 0 && memoText != null ) {
                    this.chData.chProductComplaint[lineIndex].product.commentsText = memoText;
                    // ✨ Trigger change detection for HTML editor
                    this.cdr.markForCheck();
                    return Promise.resolve([]);
                } else {
                    return firstValueFrom(this.chProductComplaintService.getMemoText( memoTextReqDto ))
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chProductComplaint[lineIndex].product.commentsText = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            // ✨ Trigger change detection for HTML editor
                            this.cdr.markForCheck();
                            return [];
                        } );
                }
            } else {
                if ( !this.creatingCH ) {
                    if ( this.chTypeObject.autofillChdescWithSummary == 'T' && this.chProductComplaint.product.chLetter == 'A' && !this.chData.chProductComplaint[lineIndex].product.commentsText) {
                        this.chData.chProductComplaint[lineIndex].product.commentsText = this.chRecord.chSummary;
                        this.chData.chProductComplaint[lineIndex].product.isTextRevised = 'T';
                    }
                    // } else {
                    //     this.chData.chProductComplaint[lineIndex].product.commentsText = '';
                    // }
                } else {
                    this.chData.chProductComplaint[lineIndex].product.commentsText = '';
                }
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
                return Promise.resolve([]);
            }
        } else {
            if ( this.chData.chProductComplaint[lineIndex].product.productMtsn == 0 ) {
                this.chData.chProductComplaint[lineIndex].product.commentsText = '';
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
            }
            return Promise.resolve([]);
        }
    }

    loadProblemDescMemoTextForLetter ( lineIndex: number ): Promise<any> {
        if ( !this.investTextLoadedSet.has( lineIndex ) ) {
            this.investTextLoadedSet.add( lineIndex );
            // Investigation Description
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chProductComplaint[lineIndex].complaint.eventProbMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.chData.chProductComplaint[lineIndex].complaint.isTextRevised !== 'T' && memoTextReqDto.mtsn && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( memoText != null ) {
                    if ( memoText !== "" ) {
                        this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = memoText;
                    }
                    // ✨ Trigger change detection for HTML editor
                    this.cdr.markForCheck();
                    return Promise.resolve([]);
                } else {
                    return firstValueFrom(this.chProductComplaintService.getMemoText( memoTextReqDto ))
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            // ✨ Trigger change detection for HTML editor
                            this.cdr.markForCheck();
                            return [];
                        } );
                }
            } else {
                // if ( !this.creatingCH && this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription === null ) {
                //     this.chData.chProductComplaint[lineIndex].complaint.eventProblemDescription = '';
                // }
                return Promise.resolve([]);
            }
        } else {
            return Promise.resolve([]);
        }
    }

    saveCommentAttachments ( attachmentGrp: number ): void {
        this.chProductComplaint.product.attachmentGrp = attachmentGrp;
        this.chProductComplaint.product.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveProblemAttachments ( attachmentGrp: number ): void {
        this.chProductComplaint.complaint.attachmentGrp = attachmentGrp;
        this.chProductComplaint.complaint.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText (): void {
        this.chProductComplaint.product.isTextRevised = 'T';
        this.dataModified();
    }

    updateProblemText (): void {
        this.chProductComplaint.complaint.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags (): void {
        if ( this.chData.chProductComplaint ) {
            for ( let i = 0; i < this.chData.chProductComplaint.length; i++ ) {
                this.chData.chProductComplaint[i].product.isTextRevised = 'F';
                this.chData.chProductComplaint[i].product.isAttachmentRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isTextRevised = 'F';
                this.chData.chProductComplaint[i].complaint.isAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly (): void {
        this.setIsStatusViewOnly( true );
        //TODO: Chinmoy: test
        // $('#commentsText').attr('contenteditable', false);
        // $('#eventProblemDescription').attr('contenteditable', false);
        this.commentAttachSettings.isViewOnly = true;
        this.problemAttachSettings.isViewOnly = true;
        uiLayoutUtils.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
        // ✨ Trigger refresh to notify tip-qa-ui components of read-only state changes
        this.refreshDataSource.update(v => v + 1);
    }

    setIsStatusViewOnly ( disabled: boolean ): void {
        this.isStatusViewOnly.set(disabled);
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly()) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly (): boolean {
        return this.isStatusViewOnly();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutChProductComplaint (): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chTypeObject.chType,
                "typeRev":      this.chTypeObject.typeRev,
                "businessUnit": this.chTypeObject.businessUnit
            };
            super.loadUILayout( params ).then( result =>{
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj =  JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.complaintView, uiLayoutObj.productInfoView, uiLayoutObj.productCommentView, uiLayoutObj.problemDescriptionView, uiLayoutObj.CHDrawerView ] );
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap( [ this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.complaintView ) {
                            this.complaintView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.complaintView, this.complaintView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.productInfoView ) {
                            this.productInfoView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.productInfoView, this.productInfoView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.productCommentView ) {
                            this.productCommentView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.productCommentView, this.productCommentView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.problemDescriptionView ) {
                            this.problemDescriptionView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.problemDescriptionView, this.problemDescriptionView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.CHDrawerView ) {
                            this.CHDrawerView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.CHDrawerView, this.CHDrawerView(), allSavedElements, allDefaultElements ));
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.chTypeObject.typeCode );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView(), this.complaintView(), this.productInfoView(), this.productCommentView(), this.problemDescriptionView(), this.CHDrawerView() );
                let combinedArrayOfAllSection = this.getCombinedArrayOfAllSection();
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                this.resetMemoTextFlags();
                super.setHeaderInfo( this.chRecord );
                if ( this.domain.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess() && this.chRecord && this.chRecord.chStatus && !this.chData.recordAlreadyLocked && this.domain.relatedChTypeAllowsEdit());
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.chRecord.chStatus == "NEW" || this.chRecord.chStatus == "SPR" || this.chRecord.chStatus == "WPD" );
                        if ( !this.canEditThisStatus ) {
                            switch ( this.chRecord.chStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse =  false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.chPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    let isScreenViewOnly = !userCanEdit || !this.canEditThisStatus || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH ) );
                    if (isScreenViewOnly) {
                        this.setScreenViewOnly();
                    }
                    if (this.stateParams.autoDisplayPopup83) {
                        this.openPopup83(isScreenViewOnly, this.chRecord, (this.chTypeObject.frcCmpltCompPop === 'T') ? true : false, this.chProductComplaint.product.chLetter);
                    }
                }
                this.enableDisableFields();
                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (!this.userCanEditProductTab()) {
                    this.setProductTabViewOnly();
                }

                if (!this.userCanEditComplaintTab()) {
                    this.setComplaintTabViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if ( this.domain.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                    this.refreshDataSource.update(v => v + 1);
                } else {
                    this.loadCustomElementsData(this.chProductComplaint.product.chLetter);
                }
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
            } );
        });
    }

    validatePartNum () {
        let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        if ( chTypeObj.dispPnValidate == "V" ) {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.chProductComplaint.product.partNumber
            };
            this.chProductComplaintService.validatePartNum( params )
                .subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        this.lookUpUIElementById.get("dispPn").drawRedBorder = true;
                    }
                } );
        }
    }

    /**
     * Called when customer number changes. Revalidates the existing part number
     * against the new customer if the "Use Customer Number to Part Number Relation" parameter is enabled.
     */
    onCustomerNumberChange(): void {
        // Only validate if there's an existing part number
        if (this.chProductComplaint?.product?.partNumber &&
            this.chProductComplaint.product.partNumber.trim() !== '') {
            this.validateCustomerPartRelation();
        }
    }

    /**
     * Continues validation after customer-part relationship check passes.
     * This method contains all the remaining validation logic from validateChProductComplaintRequired.
     */
    private continueValidationAfterCustomerPartCheck(index: number, resolve: Function, reject: Function): void {
        if ( this.isRequired( "workSupervisor", this.chProductComplaint.product.workSupervisor, this.lang().ENTER_VALID_WORK_SUPERVISOR ) ) {
            reject( "chProductComplaint validation failed" );
            return;
        }
        if ( this.isRequired( "manufactureSite", this.chProductComplaint.product.manufactureSite, this.lang().ENTER_VALID_MANUFACTURER_SITE ) ) {
            reject( "chProductComplaint validation failed" );
            return;
        }
        if ( this.isRequired( "programCode", this.chProductComplaint.complaint.programCode, this.lang().ENTER_VALID_PROGRAM_CODE ) ) {
            reject( "chProductComplaint validation failed" );
            return;
        }
        if ( this.isRequiredQty( "lineQty", this.chProductComplaint.product.lineQty, this.lang().QUANTITY_REQUIRED ) ) {
            reject( "chProductComplaint validation failed" );
            return;
        }
        if (this.isRequired("deviceType", this.chProductComplaint.product.deviceType, this.lang().ENTER_VALID_DEVICE_TYPE)) {
            reject("chProductComplaint validation failed");
            return;
        }
        if (this.isRequired("productModelNum", this.chProductComplaint.product.productModelNum, this.lang().ENTER_VALID_MODEL_NUMBER)) {
            reject("chProductComplaint validation failed");
            return;
        }
        if (this.isRequired("lotNumber", this.chProductComplaint.product.lotNumber, this.lang().ENTER_VALID_LOT_CODE)) {
            reject("chProductComplaint validation failed");
            return;
        }
        if (this.isRequired("customerQarNumber", this.chProductComplaint.product.customerQarNumber, this.lang().ENTER_VALID_QAR_NUMBER)) {
            reject("chProductComplaint validation failed");
            return;
        }
        if (this.isRequired("value", this.chProductComplaint.product.value, this.lang().ENTER_VALID_VALUE)) {
            reject("chProductComplaint validation failed");
            return;
        }

        if (this.isRequired("complaintCode", this.chProductComplaint.complaint.complaintCode, this.lang().PLEASE_ENTER_VALID_COMPLAINT_CODE_BEFORE_CONTINUING)) {
            reject("chEvaluation validation failed");
            return;
        }

        if ( this.lookUpUIElementById.get("lineQty").isRequired && this.chRecord.chQtyCh < this.chProductComplaint.product.lineQty) {
            this.lookUpUIElementById.get("lineQty").drawRedBorder = true;
            this.warningMessage = this.lang().CH_PRODUCT_LETTER_QTY_GREATER_THAN_LOT + ": " + this.chProductComplaint.product.chLetter;
            this.focusId = "lineQty";
            showModal("#warningMessChDiscrep");
            this.checkViewUpdate();
            reject( "chProductComplaint validation failed" );
            return;
        }

        if ( this.isRequired( "commentsText", this.chProductComplaint.product.commentsText, this.lang().CH_DESC_REQUIRED ) ) {
            reject( "chProductComplaint validation failed" );
            return;
        } else if ( this.chTypeObject.mustEnterNonconformDesc == "M" && isNullOrEmpty( this.chProductComplaint.product.commentsText ) ) {
            if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                this.lookUpUIElementById.get("commentsText").drawRedBorder = true;
                this.warningMessage = this.lang().CH_DESC_NOT_ENTERED + ": " + this.chProductComplaint.product.chLetter;
                this.currentLineIndex = index;
                this.focusId = "commentsText";
                showModal("#warningMessYesNoChDiscrep");
                this.checkViewUpdate();
                reject( "chProductComplaint validation failed" );
                return;
            }
        }

        if ( this.lookUpUIElementById.get("eventProblemDescription").isVisible ) {
            if ( this.isRequired( "eventProblemDescription", this.chProductComplaint.complaint.eventProblemDescription, this.lang().CH_EVENT_PROBLEM_DESC_REQUIRED ) ) {
                reject( "chProductComplaint validation failed" );
                return;
            } else if ( this.chTypeObject.reqEventDescription == "P" && isNullOrEmpty( this.chProductComplaint.complaint.eventProblemDescription ) ) {
                if ( !this.userClickedOkayForEventProblemWarning.includes( index ) ) {
                    this.lookUpUIElementById.get("eventProblemDescription").drawRedBorder = true;
                    this.warningMessage = this.lang().CH_EVENT_PROBLEM_DESC_NOT_ENTERED + ": " + this.chProductComplaint.complaint.chLetter;
                    this.currentLineIndex = index;
                    $( '#complaintTabId' ).trigger( 'click' );
                    this.focusId = "eventProblemDescription";
                    showModal("#warningMessYesNoChDiscrep");
                    this.checkViewUpdate();
                    reject( "chProductComplaint validation failed" );
                    return;
                }
            }
        }

        if(!this.validateRequiredFields()){
            reject("chProductComplaint validation failed");
            return ;
        }

        this.validateChProductComplaintRequired( index + 1, resolve, reject );
    }

    /**
     * Validates if the part number exists in Customer Master Part Number Relationship
     * when the CH Type parameter "Use Customer Number to Part Number Relation" is enabled.
     * Returns a promise that resolves to true if valid, false if invalid.
     */
    validateCustomerPartRelation(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            // Prevent concurrent dialogs
            if (this.isCustomerPartDialogOpen) {
                resolve(false);
                return;
            }

            let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();

            // Check if customer-part relation validation is enabled
            if (chTypeObj.useCustomerToPartRel !== 'T') {
                // Parameter is OFF - no validation needed
                resolve(true);
                return;
            }

            // Check if part number is empty
            if (!this.chProductComplaint.product.partNumber ||
                this.chProductComplaint.product.partNumber.trim() === '') {
                // No part number to validate
                resolve(true);
                return;
            }

            // Check if customer number is empty
            if (!this.chRecord?.customerNumber || this.chRecord.customerNumber.trim() === '') {
                // Customer required but not selected
                this.isCustomerPartDialogOpen = true;
                this.messageDialogBoxService.show(
                    this.getVariMessage("PLEASE_SELECT_A_CUSTOMER_BEFORE_ENTERING_PART_NUMBER"),
                    MESSAGE_DIALOG_BOX.OK
                ).then(() => {
                    const partNumberElement = this.lookUpUIElementById.get("partNumber");
                    if (partNumberElement) {
                        partNumberElement.drawRedBorder = false;
                    }
                    this.isCustomerPartDialogOpen = false;
                    this.domain.isSaving = false;
                    setTimeout(() => this.doFocus('partNumber'), 0);
                    resolve(false);
                });
                return;
            }

            // Perform validation
            let params: ValidateCustomerPartRelationRequestDTO = {
                "partNumber": this.chProductComplaint.product.partNumber,
                "customerNumber": this.chRecord.customerNumber,
                "businessUnit": this.userData.businessUnit
            };

            // Set flag before HTTP call to prevent race condition where two concurrent
            // calls both pass the guard at the top before either response arrives
            this.isCustomerPartDialogOpen = true;
            this.chProductComplaintService.validateCustomerPartRelation(params)
                .subscribe({
                    next: (data: ValidateCustomerPartRelationResponseDTO) => {
                        if (!data.isValid) {
                            // Show warning message and wait for user to click OK
                            this.messageDialogBoxService.show(
                                "The Part Number entered does not exist in the Customer Master Part Number Relationship. Please review.",
                                MESSAGE_DIALOG_BOX.OK
                            ).then(() => {
                                const partNumberElement = this.lookUpUIElementById.get("partNumber");
                                if (partNumberElement) {
                                    partNumberElement.drawRedBorder = false;
                                }
                                this.isCustomerPartDialogOpen = false;
                                this.domain.isSaving = false;
                                setTimeout(() => this.doFocus('partNumber'), 0);
                                resolve(false);
                            });
                        } else {
                            // Clear any red border if validation passes
                            const partNumberElement = this.lookUpUIElementById.get("partNumber");
                            if (partNumberElement) {
                                partNumberElement.drawRedBorder = false;
                            }
                            this.isCustomerPartDialogOpen = false;
                            resolve(true);
                        }
                    },
                    error: (error) => {
                        $log.error("Error validating customer-part relation:", error);
                        this.isCustomerPartDialogOpen = false;
                        this.domain.isSaving = false;
                        this.messageDialogBoxService.show(
                            "An error occurred while validating the part number. Please try again.",
                            MESSAGE_DIALOG_BOX.OK
                        );
                        resolve(false);
                    }
                });
        });
    }

    private validatePartNumberAgainstItemMaster(): Promise<boolean> {
        return new Promise((resolve) => {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.chProductComplaint.product.partNumber
            };
            this.chProductComplaintService.validatePartNum(params)
                .subscribe({
                    next: (data: ValidatePartNumberResponseDTO) => {
                        if (data.message) {
                            this.messageDialogBoxService.show(
                                this.getVariMessage(data.message),
                                MESSAGE_DIALOG_BOX.OK
                            ).then(() => {
                                const partNumberElement = this.lookUpUIElementById.get("partNumber");
                                if (partNumberElement) {
                                    partNumberElement.drawRedBorder = true;
                                }
                                this.domain.isSaving = false;
                                setTimeout(() => this.doFocus('partNumber'), 0);
                                resolve(false);
                            });
                        } else {
                            const partNumberElement = this.lookUpUIElementById.get("partNumber");
                            if (partNumberElement) {
                                partNumberElement.drawRedBorder = false;
                            }
                            resolve(true);
                        }
                    },
                    error: (error) => {
                        $log.error("Error validating part number against Item Master:", error);
                        this.domain.isSaving = false;
                        resolve(false);
                    }
                });
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration (): void {
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChTypeObject( this.chTypeDomain.currentSelectedRecord );
        this.domain.setChType(this.chTypeDomain.currentSelectedRecord.chType);
        this.chType = this.domain.getChType();
        this.chTypeObject = this.domain.getChTypeObject();
        this.updateRecordsToElementsRelation();
        let chType = this.chTypeObject.chType;
        let typeRev = this.chTypeObject.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources( this.generalView(), true );
        let complaintView = uiLayoutUtils.getViewWithoutDataSources( this.complaintView(), true );
        let productInfoView = uiLayoutUtils.getViewWithoutDataSources( this.productInfoView(), true );
        let productCommentView = uiLayoutUtils.getViewWithoutDataSources( this.productCommentView(), true );
        let problemDescriptionView = uiLayoutUtils.getViewWithoutDataSources( this.problemDescriptionView(), true );
        let CHDrawerView = uiLayoutUtils.getViewWithoutDataSources( this.CHDrawerView(), true );

        let uiLayout = { "generalView": generalView, "complaintView": complaintView, "productInfoView": productInfoView, "productCommentView": productCommentView, "problemDescriptionView": problemDescriptionView, "CHDrawerView": CHDrawerView };
        let uiLayoutString = JSON.stringify( uiLayout ); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.chTypeObject.chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        } );
        //     }
        // });
    }

    allocatedDeallocate (): void {
        showModal("#allocateDeallocate");
        if (!this.traceGridConfig()) {
            this.traceGridConfig.set(this.getTraceGridConfig());
        }
        if (!this.assignGridConfig()) {
            this.assignGridConfig.set(this.getAssignGridConfig());
        }
    }

    closeAllocateDeallocate (): void {
        //this.validateChProductComplaintData( () => {
        this.saveData();
        //}, () => {
        //} );
    }

    getSerialAssignGridConfig (): TipGridConfig<ChSerialMaster> {
        let gridConfig: TipGridConfig<ChSerialMaster> = GridComponent.getGridDefaultConfig(this.serialAssignGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getSerialAssignGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( [0] );
        };
        // gridConfig['paging'] = {
        //     pageSize: 5
        // }
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData (): void {
        this.serialAssignGridConfig.set(this.getSerialAssignGridConfig());
        this.serialAssignGridData.set([]);
    }

    /* Trace grid */
    getTraceGridConfig (): TipGridConfig<TraceOrAssignGridRecord> {
        let gridConfig: TipGridConfig<TraceOrAssignGridRecord> = GridComponent.getGridDefaultConfig(this.traceGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getTraceGridColumns( this.lang() );
        gridConfig.height = 200;
        gridConfig.width = "100%";
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            this.setDataToGlobalVar( e );
            // }
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.columnChooser = {
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig (): TipGridConfig<TraceOrAssignGridRecord>  {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assignGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getAssignGridColumns( this.lang() );
        gridConfig.height = 200;
        gridConfig.width = "100%";
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            this.setDataToGlobalVar( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            this.setDataToGlobalVar( e );
            // }
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.columnChooser = {
            "enabled": false
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar ( e: any ): void {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign (): void {
        this.insertChSerialProduct( this.moveData );
    }

    moveAssignToTrace (): void {
        this.deleteChSerialProduct( this.moveData );
    }

    loadAllocateDeallocateTrace ( chSerialMasterListBasedOnLetterForTrace: ChSerialMaster[] ): void {
        const newTraceGridData: TraceOrAssignGridRecord[] = [];
        if ( chSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element: TraceOrAssignGridRecord = {
                    "chsn":            chSerialMasterListBasedOnLetterForTrace[i].chsn,
                    "chLetter":        this.chProductComplaint.product.chLetter,
                    "sn":              chSerialMasterListBasedOnLetterForTrace[i].sn,
                    "storedUid":       chSerialMasterListBasedOnLetterForTrace[i].storedUid,
                    "rawUid":          chSerialMasterListBasedOnLetterForTrace[i].rawUid,
                    "concatenatedUid": chSerialMasterListBasedOnLetterForTrace[i].concatenatedUid,
                    "businessUnit":    chSerialMasterListBasedOnLetterForTrace[i].businessUnit
                };
                newTraceGridData.push( element );
            }
        }
        this.traceGridData.set(newTraceGridData);
    }

    loadAllocateDeallocateAssign ( chSerialMasterListBasedOnLetterForAssign: ChSerialMaster[] ): void {
        const newAssignGridData: TraceOrAssignGridRecord[] = [];
        if ( chSerialMasterListBasedOnLetterForAssign ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForAssign.length; i++ ) {
                let element: TraceOrAssignGridRecord = {
                    "chsn":            chSerialMasterListBasedOnLetterForAssign[i].chsn,
                    "chLetter":        this.chProductComplaint.product.chLetter,
                    "sn":              chSerialMasterListBasedOnLetterForAssign[i].sn,
                    "storedUid":       chSerialMasterListBasedOnLetterForAssign[i].storedUid,
                    "rawUid":          chSerialMasterListBasedOnLetterForAssign[i].rawUid,
                    "concatenatedUid": chSerialMasterListBasedOnLetterForAssign[i].concatenatedUid,
                    "businessUnit":    chSerialMasterListBasedOnLetterForAssign[i].businessUnit
                };
                newAssignGridData.push( element );
            }
        }
        this.assignGridData.set(newAssignGridData);
        this.serialAssignGridData.set(chSerialMasterListBasedOnLetterForAssign || []);
    }

    getAllocatedBasedOnLetterForProduct ( notUpdateViews?: boolean ): void {
        if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
            let self = this;
            let params: ChSerialProductDTO = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "chLetter":     this.chProductComplaint.product.chLetter
            };
            this.chProductComplaintService.getAllocatedBasedOnLetterForProduct( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if ( data.chSerialMasterList || data.chSerialMasterForUnassigned ) {
                            self.chSerialMasterListBasedOnLetterForAssign = data.chSerialMasterList;
                            self.chSerialMasterListBasedOnLetterForTrace = data.chSerialMasterForUnassigned;
                            this.autoAssignSerial = false;
                            if (self.chSerialMasterListBasedOnLetterForTrace.length == 1 && self.chSerialMasterListBasedOnLetterForAssign.length == 0 && self.domain.shouldAutoAllocateSerial) {
                                self.domain.shouldAutoAllocateSerial = false;
                                this.moveData = self.chSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].chLetter = this.chProductComplaint.product.chLetter;
                                this.autoAssignSerial = true;
                                this.autoAllocateExistingLetters();
                                this.insertChSerialProduct ( this.moveData );
                                self.chSerialMasterListBasedOnLetterForAssign = self.chSerialMasterListBasedOnLetterForTrace;
                                self.chSerialMasterListBasedOnLetterForTrace = [];
                            } else {
                                self.domain.shouldAutoAllocateSerial = false;
                            }
                            self.loadAllocateDeallocateAssign( self.chSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.chSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( !notUpdateViews ) {
                        self.updateViews();
                    }
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                } );
        } else {
            this.updateViews();
        }
    }

    autoAllocateExistingLetters(): void {
        if (this.chData.chProductComplaint && this.chData.chProductComplaint.length > 1
            && !this.preventAutoAllocateExistingLetters) {
            // The first letter is already included in the moveData array.
            for (let i = 1; i < this.chData.chProductComplaint.length; i++) {
                let chProductComplaint = lodash.cloneDeep(this.chData.chProductComplaint[i]);
                let tempMoveData = lodash.cloneDeep(this.moveData[0]);
                tempMoveData.chLetter = chProductComplaint.product.chLetter;
                this.moveData.push(tempMoveData);
            }
            this.preventAutoAllocateExistingLetters = true;
        }
    }

    insertChSerialProduct ( moveData: TraceOrAssignGridRecord[] ): void {
        let self = this;
        let chSerialProductList: ChSerialProductDTO[] = [];
        if ( moveData ) {
            for ( var i = 0; i < moveData.length; i++ ) {
                let element: ChSerialProductDTO = {
                    "chsn":            moveData[i].chsn,
                    "chLetter":        moveData[i].chLetter,
                    "businessUnit":    moveData[i].businessUnit,
                    "sn":              moveData[i].sn,
                    "storedUid":       moveData[i].storedUid,
                    "rawUid":          moveData[i].rawUid,
                    "concatenatedUid": moveData[i].concatenatedUid
                };
                chSerialProductList.push( element );
            }
            let params: ChSerialProductListDTO = {
                "chSerialProductList": chSerialProductList
            };
            this.chProductComplaintService.saveChSerialProductPerLetterPerTracebility( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.getAllocatedBasedOnLetterForProduct( true );
                        this.moveData = [];
                        if (this.autoAssignSerial) {
                            this.closeAllocateDeallocate();
                        }
                    }
                } );
        }
    }

    deleteChSerialProduct ( moveData: TraceOrAssignGridRecord[] ): void {
        let self = this;
        let chSerialProductList: ChSerialProductDTO[] = [];
        if (moveData) {
            for ( var i = 0;i < moveData.length ; i++ ) {
                let element: ChSerialProductDTO = {
                    "chsn":         moveData[i].chsn,
                    "chLetter":     moveData[i].chLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "sn":           moveData[i].sn
                };
                chSerialProductList.push( element );
            }
            let params: ChSerialProductListDTO = {
                "chSerialProductList": chSerialProductList
            };
            this.chProductComplaintService.deleteChSerialProduct( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.getAllocatedBasedOnLetterForProduct( true );
                        this.moveData = [];
                    }
                } );
        }
    }

    updateQuantityBasedOnGrid (): void {
        if (this.serialAssignGridData() && this.serialAssignGridData().length > 0) {
            this.chProductComplaint.product.lineQty = this.serialAssignGridData().length;
        } else {
            this.chProductComplaint.product.lineQty = 0;
        }
        // this.updateViews();
    }

    getLoginIdGridConfig (): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig: TipGridConfig<GApprGroupsToLoginRel> = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            const loginIdGrid = this.loginIdDataGrid();
            if (!loginIdGrid) return;
            let dataGrid = loginIdGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.setData( e.component.getSelectedRowsData(  )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData(  ) [0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data: GApprGroupsToLoginRel ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    $log.info( "goingtostate=", transitionInfo.goingToState );

                    if ( this.domain.isChUpdating()) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }

                    super.cleanup();
                    if ( ( !transitionInfo.goingToState.includes( "/app/complainthandling" ) || transitionInfo.goingToState.includes( "/app/complainthandling/chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    }
                    //this.domain.lockedByOther.set(false);
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.commentAttachSettings.viewingDoc || this.problemAttachSettings.viewingDoc ) {
                        this.commentAttachSettings.viewingDoc = false;
                        this.problemAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    //this.validateChProductComplaintData( () => {
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther.set(false);
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        // if (eventType === "stateChange" && this.chRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.chRecord.chsn) {
        //         super.unlockCh(this.chRecord.chsn);
        //     }
        //     doLogout = false;
        // }

        return true;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createCHApprovalGroup ( newWhoResp: string, approvalGroup: string ): void {
        if ( newWhoResp ) {
            let params: ChProcessToNextStatusRequestDTO = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chTypeObject.typeCode,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup,
                "chWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.chProductComplaintService.processToNextChStatus( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    hideModal("#findAssigneeModel");
                    this.chData.chRecord = data.chRecord;
                    this.chRecord = data.chRecord;
                    super.setHeaderInfo( this.chRecord);
                    super.navigateToPage( 'chapprovals', {}, true );
                }
            } );
        }
    }

    openZoomMemoForChProduct (event: any,  element: TipQaUiElement ): void {
        this.zoomElement = element;
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoFindFrom => {
            zoomMemoFindFrom.openZoomMemoForm(element);
        })
    }

    displayErrorMessage ( message: string ): void {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    openWorkOrderFindForm(): void {
        this.workOrderFindFormComponent.loadComponent().then(workOrderFindForm => {
            workOrderFindForm.showFindForm()
        });
    }

    selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent): void {
        this.chProductComplaint.product.workOrder = selectedRow.workOrder;
        this.chProductComplaint.product.partNumber = selectedRow.partNumber;
        this.chProductComplaint.product.project = selectedRow.project;
        this.chProductComplaint.product.contract = selectedRow.contract;
        this.workOrderModified();
        // ✨ Trigger refresh to update UI immediately
        this.refreshDataSource.update(v => v + 1);
    }

    insertPartNumber(): void {
        this.partNumberFindFormComponent.loadComponent().then(partNumberFindForm => {
            // Get CH Type configuration to determine if customer-part relation filtering should be applied
            let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
            let useCustomerToPartRel = chTypeObj.useCustomerToPartRel === 'T';

            // Always pass useCustomerToPartRel flag to ensure proper filtering behavior
            // When useCustomerToPartRel is true and no customer is selected, the find form will return empty results
            let params = {
                "customerNumber": this.chRecord?.customerNumber || null,
                "useCustomerToPartRel": useCustomerToPartRel
            };

            partNumberFindForm.showFindForm(false, params);
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if(lodash.size(selectedRows) > 0) {
            this.chProductComplaint.product.partNumber = selectedRows[0].partNumber;
            this.chProductComplaint.product.partDescription = selectedRows[0].partDesc;
            this.loadPartNumberDetails();
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openManufacturingSiteFindForm(): void {
        this.manufacturerFindFormComponent.loadComponent().then(manufacturerFindForm => {
            manufacturerFindForm.showFindForm()
        });
    }

    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent): void {
        if (lodash.size(rows) > 0) {
            this.chProductComplaint.product.manufactureSite = rows[0].manufacturer;
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openLocationFindForm(): void {
        this.locationFindFormComponent.loadComponent().then(locationFindForm => {
            let params = {
                "moduleType": MODULE_NAME.CH
            };
            locationFindForm.showFindForm(params)
        })
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent): void  {
        if(lodash.size(selectedRows) > 0) {
            this.chProductComplaint.product.locateCode = selectedRows[0].locateCode;
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openProjectFindForm(): void  {
        this.projectFindFormComponent.loadComponent().then(projectFindForm => {
            projectFindForm.showFindForm();
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent): void {
        if(lodash.size(selectedRows) > 0) {
            this.chProductComplaint.product.project = selectedRows[0].project;
            this.projectOrContractChanged('project');
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openContractFindForm(): void {
        this.contractFindFormComponent.loadComponent().then(contractFindForm => {
            contractFindForm.showFindForm();
        })
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent): void {
        if(lodash.size(selectedRows) > 0) {
            this.chProductComplaint.product.project = selectedRows[0].project;
            this.chProductComplaint.product.contract = selectedRows[0].contract;
            this.chProductComplaint.product.priorityRating = selectedRows[0].priorityRating;
            this.focusId = 'contract';
            this.doFocus('contract');
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openSupPartFindForm(): void {
        this.alternateFindFormComponent.loadComponent().then(alternateFindForm => {
            this.focusId = 'supplierPartNumber';
            alternateFindForm.showFindForm(false, this.chProductComplaint.product.partNumber);
        })
    }

    openMfgPartFindForm(): void {
        this.alternateFindFormComponent.loadComponent().then(alternateFindForm => {
            this.focusId = 'mfgPartNumber';
            alternateFindForm.showFindForm(false, this.chProductComplaint.product.partNumber);
        });
    }

    alternatePartGridClickOK(selectedRows: AlternatePartFindFormEvent): void {
        if(lodash.size(selectedRows) > 0) {
            if (this.focusId == 'supplierPartNumber') {
                this.chProductComplaint.product.supplierPartNumber = selectedRows[0].supplierPartNumber;
                this.dataModified();
            } else if (this.focusId == 'mfgPartNumber') {
                this.chProductComplaint.product.mfgPartNumber = selectedRows[0].mfgPartNumber;
                this.dataModified();
            }
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    openProgramFindForm(): void {
        this.programFindFormComponent.loadComponent().then(programFindForm => {
            let findFormParams: any = {};
            findFormParams.moduleType = "CH";
            findFormParams.useChTypeToProgram = this.chTypeObject.useTypeToProgramRel;
            findFormParams.chType = this.chTypeObject.chType;
            programFindForm.showFindForm(findFormParams);
        })
    }

    programFindFormGridClickOK(selectedRows: ProgramFindFormEvent): void {
        if(lodash.size(selectedRows) > 0) {
            this.chProductComplaint.complaint.programCode = selectedRows[0].programCode;
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    workOrderModified(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.dataModified();
        if (this.chProductComplaint.product.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.chProductComplaint.product.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.chProductComplaintService.getWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else if (data.workOrder) {
                    let workOrder = data.workOrder;
                    this.workOrder = workOrder;
                    this.dataLoading = true;
                    this.chProductComplaint.product.partNumber = workOrder.partNumber;
                    setTimeout(() => {
                        this.dataLoading = false;
                    }, 600);
                    this.loadPartNumberDetails();
                    this.dataModified();
                } else {
                    this.chProductComplaint.product.partNumber = "";
                    this.chProductComplaint.product.project = "";
                    this.chProductComplaint.product.contract = "";
                    this.chProductComplaint.product.partDescription = "";
                    setTimeout(() => {
                        this.dataLoading = false;
                    }, 600);
                }
            });
        }
    }

    loadPartNumberDetails(): Promise<void> {
        if (this.domain.isFromChUIConfig) {
            return Promise.resolve();
        }
        let params1: ItemMasterRequestDTO = {
            "partNumber":                  this.chProductComplaint.product.partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        if (this.chProductComplaint.product.partNumber != null && this.chProductComplaint.product.partNumber != undefined && this.chProductComplaint.product.partNumber != "") {
            return new Promise<void>(resolve => {
                this.chProductComplaintService.getItemMaster(params1).subscribe(data1 => {
                    if (data1.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data1.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data1.itemMaster) {
                            let itemMaster = data1.itemMaster;
                            this.chProductComplaint.product.partDescription = itemMaster.partDesc;
                            if (data1.flowableCustomElements && data1.flowableCustomElements.length > 0) {
                                this.flowItemMasterCustomDataToChRecord(data1.flowableCustomElements);
                            }
                        }
                    }
                    resolve();
                });
            });
        } else {
            this.chProductComplaint.product.partDescription = "";
            return Promise.resolve();
        }
    }

    flowItemMasterCustomDataToChRecord(flowableCustomElementsData: ImCustomData[]) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    viewLetterList() {
        this.letterListGridConfig = this.getLetterListGridConfig();
        this.letterListGridData.set([]);
        showModal("#letterList");
        this.loadLetterList();
    }

    /* Letter List */
    getLetterListGridConfig (): TipGridConfig<ChLetterListResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.letterListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chProductComplaintService.getLetterListGridColumns( this.lang() );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.showBorders = true;
        return gridConfig;
    }

    loadLetterList() {
        let params: ChLetterListRequestDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "status":       'NEW'
        };
        this.chProductComplaintService.getChLetterList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.letterListGridData.set(data.chLetterList);
            }
        });
    }

    openStandardTextFind(): void {
        this.domain.standardTextFindFormComponent.loadComponent().then(standardTextFindForm => {
            if (this.complaintVisible()) {
                this.domain.standartTextAppliesToModule = "appliesToChComplaint";
                let copyToAttachmentDTO = {
                    "moduleType":    this.problemAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.problemAttachSettings.businessUnit,
                    "attachmentGrp": this.problemAttachSettings.attachmentGrp
                };
                standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
            } else {
                this.domain.standartTextAppliesToModule = "appliesToChProduct";
                let copyToAttachmentDTO = {
                    "moduleType":    this.commentAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.commentAttachSettings.businessUnit,
                    "attachmentGrp": this.commentAttachSettings.attachmentGrp
                };
                standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
            }
        })
    }

    standardTextFindFormGridClickOK ( memo: string, attachmentGrp: number, attachmentGrpUpdated: boolean ): void {
        if (this.complaintVisible()) {
            if ( this.chProductComplaint.complaint.eventProblemDescription ) {
                this.chProductComplaint.complaint.eventProblemDescription = this.chProductComplaint.complaint.eventProblemDescription + "\n" + memo;
            } else {
                this.chProductComplaint.complaint.eventProblemDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.problemAttachSettings.attachmentGrp = attachmentGrp;
                this.saveProblemAttachments(attachmentGrp);
            }
            this.updateProblemText();
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
        } else {
            if ( this.chProductComplaint.product.commentsText ) {
                this.chProductComplaint.product.commentsText = this.chProductComplaint.product.commentsText + "\n" + memo;
            } else {
                this.chProductComplaint.product.commentsText = memo;
            }
            if (attachmentGrpUpdated) {
                this.commentAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCommentAttachments(attachmentGrp);
            }
            this.updateCommentsText();
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
        }
    }

    openworkSupervisorFindForm(): void {
        this.domain.loginIdFindFormComponet.loadComponent().then(loginIdFindForm => {
            loginIdFindForm.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        if(lodash.size(rows) > 0) {
            this.chProductComplaint.product.workSupervisor = rows[0].loginId;
            this.dataModified();
            // ✨ Trigger refresh to update UI immediately
            this.refreshDataSource.update(v => v + 1);
        }
    }

    projectChanged(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.projectOrContractChanged('project');
    }

    contractChanged(): void {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.projectOrContractChanged('contract');
    }

    projectOrContractChanged(field: string): void {
        if (!this.projectList) {
            let params: FindFormProjectListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }  else {
                    this.projectList = data.projectList;
                    this.updateProjectOrContractAssociatedFields(field);
                }
            });
        } else {
            this.updateProjectOrContractAssociatedFields(field);
        }
    }

    updateProjectOrContractAssociatedFields(field: string): void {
        if (!lodash.isEmpty(this.chProductComplaint.product[field])) {
            let index: number;
            if (field == "project") {
                index = this.projectList.findIndex(row => row.project == this.chProductComplaint.product.project);
            } else {
                index = this.projectList.findIndex(row => row.contract == this.chProductComplaint.product.contract);
            }
            if (index != -1) {
                this.chProductComplaint.product.project = this.projectList[index].project;
                if ((lodash.isEmpty(this.projectList[index].contract) || this.projectList[index].contract.trim() == '') && !lodash.isEmpty(this.chProductComplaint.product.contract) && field == 'project') {
                    this.messageDialogBoxService.show(this.getVariMessage("PROJECT_NOT_ASSOCIATED_WTIH_CONTRACT"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.chProductComplaint.product.contract = this.projectList[index].contract;
                        }
                    });
                } else {
                    this.chProductComplaint.product.contract = this.projectList[index].contract;
                }
                this.chProductComplaint.product.priorityRating = this.projectList[index].priorityRating;
                this.chProductComplaint.product.projectDesc = this.projectList[index].projectDesc;
            } else {
                this.chProductComplaint.product.priorityRating = null;
            }
        }
    }

    updateHeaderComplaintDate(chProductComplaint: ChProductComplaintExtendedDTO): void {
        if (chProductComplaint && chProductComplaint.complaint) {
            this.domain.headerInfo.dateComplaint = dateToFrmtDate(chProductComplaint.complaint.dateOfIncident);
        }
    }

    userCanEditCurrentTab(): boolean {
        return this.complaintVisible() ? this.userCanEditComplaintTab() : this.userCanEditProductTab();
    }

    userCanEditProductTab(): boolean {
        return this.userData.menuAccessMap.CHtsProduct503 && this.userData.menuAccessMap.CHtsProduct503.accessType == 'E';
    }

    userCanEditComplaintTab(): boolean {
        return this.userData.menuAccessMap.CHtsComplaint503 && this.userData.menuAccessMap.CHtsComplaint503.accessType == 'E';
    }

    productComplaintTabChanged(complaintVisible: boolean): void {
        this.complaintVisible.set(complaintVisible);
    }

    setProductTabViewOnly(): void {
        this.setIsStatusViewOnly(true);
        this.commentAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.productInfoView(), this.productCommentView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // ✨ Trigger refresh to notify tip-qa-ui components of read-only state changes
        this.refreshDataSource.update(v => v + 1);
    }

    setComplaintTabViewOnly(): void {
        this.problemAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.complaintView(), this.problemDescriptionView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // ✨ Trigger refresh to notify tip-qa-ui components of read-only state changes
        this.refreshDataSource.update(v => v + 1);
    }

    correctiveActionFindFormGridClickOK(event: CorrectiveActionFindFormEvent): void {
        //method is there to support
    }

    openTab(event: ValueChangedEvent, id: "product" | "complaint", specificTab: string, specificTabLinks: string): void {
        openTabFunction(event, id, specificTab, specificTabLinks);
    }

    openPopup(popupVal) {
        if (popupVal === 83) {
            this.openPopup83(this.isStatusViewOnly(), this.chRecord, (this.chTypeObject.frcCmpltCompPop === 'T'), this.chProductComplaint.product.chLetter);
        }
    }

	getAllAttachments() {
        this.commentAttachSettings.attachmentGrp = this.chProductComplaint.product.attachmentGrp;
        this.problemAttachSettings.attachmentGrp = this.chProductComplaint.complaint.attachmentGrp;
	}

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        let commentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "commentsText");
        let problemAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "eventProblemDescription");

        // Build dmWhereUsedDTOList for comment attachment
        const commentDmWhereUsedDTOList: DmWhereUsedDTO[] = [];
        const problemDmWhereUsedDTOList: DmWhereUsedDTO[] = [];

        if (commentAttachment) {
            const commentSettings = commentAttachment.settings();
            dmAttachmentBarComponents.push(commentAttachment);

            for (let savedLine of this.chData.chProductComplaint) {
                let prevLine = this.chDataCopy.chProductComplaint?.find(row => row.complaint.chComplaintPk == savedLine.complaint.chComplaintPk);
                if (!prevLine || savedLine.product.attachmentGrp != prevLine.product.attachmentGrp) {
                    commentDmWhereUsedDTOList.push({
                        prevAttachGrp: prevLine ? prevLine.product.attachmentGrp : 0,
                        attachmentGrp: savedLine.product.attachmentGrp ?? 0,
                        moduleType:    commentSettings.moduleType,
                        businessUnit:  commentSettings.businessUnit,
                        seqSuppNum:    this.chRecord.chsn?.toString(),
                        attachBarName: "Product/Complaint Comments"
                    });
                }
            }

            // Update the local settings object
            this.commentAttachSettings = {
                ...commentSettings,
                prevAttachGrp: commentSettings.attachmentGrp,
                dmWhereUsedDTOList: commentDmWhereUsedDTOList
            };
            dmAttachmentSettings.push(this.commentAttachSettings);
        }

        if (problemAttachment) {
            const problemSettings = problemAttachment.settings();
            dmAttachmentBarComponents.push(problemAttachment);

            for (let savedLine of this.chData.chProductComplaint) {
                let prevLine = this.chDataCopy.chProductComplaint?.find(row => row.complaint.chComplaintPk == savedLine.complaint.chComplaintPk);
                if (!prevLine || savedLine.complaint.attachmentGrp != prevLine.complaint.attachmentGrp) {
                    problemDmWhereUsedDTOList.push({
                        prevAttachGrp: prevLine ? prevLine.complaint.attachmentGrp : 0,
                        attachmentGrp: savedLine.complaint.attachmentGrp ?? 0,
                        moduleType:    problemSettings.moduleType,
                        businessUnit:  problemSettings.businessUnit,
                        seqSuppNum:    this.chRecord.chsn?.toString(),
                        attachBarName: "Event / Problem Description"
                    });
                }
            }

            // Update the local settings object
            this.problemAttachSettings = {
                ...problemSettings,
                prevAttachGrp: problemSettings.attachmentGrp,
                dmWhereUsedDTOList: problemDmWhereUsedDTOList
            };
            dmAttachmentSettings.push(this.problemAttachSettings);
        }

        // Update element references AFTER settings are updated
        // This ensures tip-qa-ui receives complete data when input signal triggers
        if (commentAttachment) {
            this.updateElementAttachmentSettings("commentsText", this.commentAttachSettings);
        }
        if (problemAttachment) {
            this.updateElementAttachmentSettings("eventProblemDescription", this.problemAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through productCommentView and problemDescriptionView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.productCommentView,
            this.problemDescriptionView
        ];

        // Search across all view arrays to find the element
        for (const viewArray of allViews) {
            if (!viewArray) continue; // Skip null/undefined arrays

            const elementIndex = viewArray().findIndex(e => e && e.id === elementId);
            if (elementIndex !== -1) {
                // Found the element - update it with new settings
                viewArray.update(v => {
                    const updatedView = [...v];
                    updatedView[elementIndex] = {
                        ...updatedView[elementIndex],
                        attachmentSettings: newSettings
                    };
                    return updatedView;
                });
                return; // Element updated, exit
            }
        }

        // Element not found in any view - log warning for debugging
        console.warn(`updateElementAttachmentSettings: Element "${elementId}" not found in any view array`);
    }

    setEditorConfigClosureComments(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
		editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.chClosure.isTextRevised = 'T'
                }
            });
        };
        const closureEditor = this.closureCommentsEditorComponent();
        if (closureEditor) {
            setHtmlConfigToComponent(closureEditor, editorConfig);
        }
    }

    openClosureComments(): void {
        this.configureClosureDetails();
        showModal('#closureCommentsModal');
        if(this.chClosure.closeMtsn) {
            let params: MemoRequestDTO = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chClosure.closeMtsn,
                "businessUnit": this.chClosure.businessUnit
            };
            this.chProductComplaintService.getMemoText(params).subscribe(data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.closureCommentsModel.set(data.text);
                }
            });
        }
    }

    configureClosureDetails(): void {
        this.chClosure = this.getChClosure();
        this.chClosure.isTextRevised = 'F';
        this.chClosure.isAttachmentRevised = 'F';
        this.prevClsAttachGrp = this.chClosure.attachmentGrp;
        this.closureAttachmentSettings.update(settings => ({
            ...settings,
            attachmentGrp: this.chClosure.attachmentGrp,
            businessUnit: this.chClosure.businessUnit,
            isViewOnly: this.getIsStatusViewOnly()
        }));
        this.closureCommentsModel.set("");
    }

    getChClosure(): ChClosure {
        let chClosure: ChClosure = this.getExistingChColsure();
        if(!chClosure) {
            chClosure =  this.getNewChColsure();
        }
        return chClosure;
    }

    getExistingChColsure(): ChClosure {
        return lodash.cloneDeep(this.chData?.chClosures?.find(
            item => item.chLetter === this.chProductComplaint.product.chLetter)
        );
    }

    getNewChColsure(): ChClosure {
        return {
            chsn: this.chRecord.chsn,
            businessUnit: this.chRecord.businessUnit,
            chLetter: this.chProductComplaint.product.chLetter,
            lineQty: this.chProductComplaint.product.lineQty,
            closeMtsn: 0,
            attachmentGrp: 0,
            popupComplete: 'F',
            isPopupRevised: 'F',
            isTextRevised: 'F',
            isAttachmentRevised: 'F',
            isLetterDeleted: 'F',
            customerNotified: 'F',
        };
    }

    saveClosureComments(): void {
		hideModal('#closureCommentsModal');

        if(this.chClosure.isTextRevised === 'F' && this.chClosure.isAttachmentRevised === 'F') {
            return;
        }

        this.chClosure.clsCommentsText = this.closureCommentsModel();
        this.chClosure.attachmentGrp = this.closureAttachmentSettings().attachmentGrp;

        let params: ChClosureListDTO = this.prepareClosureSaveParams();

        this.angularDataService.saveChClosure(params).pipe(map(result => result.body))
            .subscribe(data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDMwhereUsedForClsComments();
                    if(data.chClosures) {
                        this.chData.chClosures = data.chClosures;
                    }
                };
            })
    }

    prepareClosureSaveParams(): ChClosureListDTO {
        let chClosureList: ChClosure[] = lodash.cloneDeep(this.chData.chClosures);

        if (!chClosureList) {
            chClosureList = [];
        }

        chClosureList.forEach(closure => {
            closure.isTextRevised = 'F';
            closure.isAttachmentRevised = 'F';
        });

        let existingClosure = chClosureList.find(item => item.chLetter === this.chClosure.chLetter);

        if (existingClosure) {
            existingClosure.clsCommentsText = this.chClosure.clsCommentsText;
            existingClosure.closeMtsn = this.chClosure.closeMtsn;
            existingClosure.attachmentGrp = this.chClosure.attachmentGrp;
            existingClosure.isTextRevised = this.chClosure.isTextRevised;
            existingClosure.isAttachmentRevised = this.chClosure.isAttachmentRevised;
        } else {
            chClosureList.push(this.chClosure);
        }

        chClosureList = lodash.sortBy(chClosureList, 'chLetter');

        return {
            "chClosures":   chClosureList,
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
    }

    cancelClosureComments(): void {
        hideModal('#closureCommentsModal');
    }

    isPreFillClosureButtonVisible(): boolean {
        return this.chPwAdmin?.allowEarlyEditWclComments === 'T';
    }

    isPreFillClosureButtonDisabled(): boolean {
        return !this.chProductComplaint?.product?.chProductPk;
    }

    saveClosureAttachment(attach: number): void {
        this.closureAttachmentSettings.update(settings => ({
            ...settings,
            attachmentGrp: attach
        }));
        this.chClosure.isAttachmentRevised = 'T';
    }

    updateDMwhereUsedForClsComments(): void {
        const closureAttachBar = this.closureAttachmentBarComponent();
        if (closureAttachBar) {
            // Update the local settings object (source) instead of attachment bar's input signal
            this.closureAttachmentSettings.update(settings => ({
                ...settings,
                prevAttachGrp: this.prevClsAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(
                    null, null, null, "Closure Comments", this.chRecord.chsn?.toString()
                )
            }));

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.closureAttachmentSettings()],
                closureAttachBar.attachmentService,
                closureAttachBar.lang()
            );
        }
    }
}

export { ChProductComplaintComponent as ChProductComplaint };
