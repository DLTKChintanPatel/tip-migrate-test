import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component, ElementRef, ChangeDetectorRef, NgZone } from "@angular/core";
import lodash from "lodash";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import moment from "moment";
import $log from "hlog";
import { GetGSerialAssignRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGSerialAssignRecordsRequestDTO.model";
import { SupplierFromReceiverRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierFromReceiverRequestDTO.model";
import { SupplierSiteCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model";
import { TestInspectionCSVGenerateRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectionCSVGenerateRequestDTO.model";
import { TestInspectSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectSaveRequestDTO.model";
import { TestInspectValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectValidationRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TestInspectCreateSetupRequestDTO } from "../../../../common/dataservice/dto/testInspectCreateSetupRequestDTO.model";
import { TestInspectDefectCodeListRequestDTO } from "../../../../common/dataservice/dto/testInspectDefectCodeListRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { SfeTestInspCreateSetup, ValidateToolNumberPromiseType } from "../../../shopFloorExecution/shopFloorExecution.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { TestInspectDomain } from "../testInspect.domain";
import { TestInspectCommonController } from "../testInspectCommon.controller";
import { TestInspectCreateService } from "./testInspectCreate.svc";
import { TcDetailService } from "../../../traceableConfiguration/tcDetail/tcDetail.service";
import { OpenNcSnListRequestDTO } from "src/sm_client/app/common/dataservice/dto/openNcSnListRequestDTO.model";
import { WorkOrderSnOperationsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderSnOperationsListRequestDTO.model";
import { WorkOrderSnOperationsDTO } from "src/sm_client/app/common/dataservice/dto/workOrderSnOperationsDTO.model";
import { SFEToolUsageRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SFEToolUsageDTO } from "src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model";
import { ComponentPartFromBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/componentPartFromBOMRequestDTO.model";
import { ComponentRefDesFromBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/componentRefDesFromBOMRequestDTO.model";
import { CellPreparedEvent, EditorPreparingEvent } from "devextreme/ui/data_grid";
import { ValidatePNReqestDTO } from "src/sm_client/app/common/dataservice/dto/validatePNReqestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";
import { TestInspectSerialRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectSerialRequestDTO.model";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { WorkOrderOperationStepsFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderOperationStepsFindForm/workOrderOperationStepsFindForm.component";
import { OperationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { FindPartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model";
import { SfeFindWorkOrderListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderRequestDTO.model";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { NcWorkflowHoldStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model";
import { NcWorkFlowHoldStatusPromptComponent } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { SnRefDesignatorDTO } from "src/sm_client/app/common/dataservice/dto/snRefDesignatorDTO.model";
import { ComponentPartFromBOMDTO } from "src/sm_client/app/common/dataservice/dto/componentPartFromBOMDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { GDefectCodes } from "src/sm_client/app/common/dataservice/domain/gDefectCodes.model";
import { TcCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { SnToolUsageListDTO } from "src/sm_client/app/common/dataservice/dto/snToolUsageListDTO.model";
import { TestInspectValidationResponseDTO } from "src/sm_client/app/common/dataservice/dto/testInspectValidationResponseDTO.model";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { CapitalizeDirective } from "src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive";

// Global jQuery declaration
declare const $: any;

@Component({
    selector: 'test-inspect-create',
    templateUrl: './testInspectCreate.html',
    styleUrls: ['./testInspectCreate.css'],
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        CapitalizeDirective,
        WorkOrderFindFormComponent,
        AssetNumberFindFormComponent,
        OperationFindFormComponent,
        WorkOrderOperationStepsFindFormComponent,
        PartNumberFindFormComponent,
        WorkCenterFindFormComponent,
        NcWorkFlowHoldStatusPromptComponent,
        TipInfoDrilldownComponent
    ]
})
export class TestInspectCreateComponent extends TestInspectCommonController implements OnInit, OnDestroy, AfterViewInit {

    findFormLoaded: {
        assetNumber?: boolean;
        workCenter?: boolean;
    } = {}
    tiBOMGridContainer: string;
    tiBOMPartRevGridContainer: string;
    showCustom: boolean;
    shopDataDisabled: boolean;
    isOperationFail: boolean;
    shopToolsGridData: SFEToolUsageDTO[];
    shopToolsAdded: SFEToolUsageDTO[];
    shopToolsDeleted: SFEToolUsageDTO[];
    dataObject: any & SfeTestInspCreateSetup;
    partNumberMRUValues: any;
    workOrderMRUValues: any;
    supplierMRUValues: any;
    isMultiple: boolean;
    multiDefectGridContainer: string;
    shopToolsGridContainer: string;
    standardTextGridContainer: string;
    multiDefectGridCanEdit: boolean;
    testAccess: any;
    hasCanceledAttachmentBars: boolean;
    isAfterNcCreation: boolean;
    inspectionViewOnly: boolean;
    readOnlyPasswordField: boolean;
    allSelected: boolean;
    allowSubmit: boolean;
    isSerialized: boolean;
    standardRemarkModalValue: string;
    tiToolUsageGridConfiguration: any;
    parentSerialNumber: string;
    isRetest: boolean;
    uniqueId: number;
    siteCodesList: string[];
    lastSupplier: string;
    focusId: string;
    BOMRefDesList: SnRefDesignatorDTO[];
    BOMPartRev: any;
    BOMPartRevList: ComponentPartFromBOMDTO[];
    tiBomRefDesSubmitFn: string;
    tiBomPartRevisionSubmitFn: string;
    tiRefDesRowSelected: string | boolean;
    tiPartRevSelected: string;
    fromGridRefDes: string;
    fromGridPartRev: string;
    needsFailChain: boolean;
    warningMessOkEvent: any;
    dateCodeEntry: any;
    currentDateCodeEntry: any;
    validations: any;
    componentDetails: any;
    componentItem: any;
    toolNumEntry: any;
    instructionAttachSettings: TipAttachmentSettings;
    resultAttachSettings: TipAttachmentSettings;
    standardRemarkAttachSettings: TipAttachmentSettings;
    disabledNCCreate: boolean;
    disallowDefectFreeComments: boolean;
    recordIsViewOnly: boolean;
    BOMulPartRev: any;
    showImgPlus: boolean;
    showSingleMultiple: boolean;
    hideWorkOrderPartRev: any;
    hidePartRevision: any;
    hideSingle: boolean;
    allowPrintLabel: boolean;
    hideComponentdetail: boolean;
    forceCompDetail: string;
    hideGetSupplierBtn: boolean;
    hideDateCodeEntry: boolean;
    multiDefectGridConfig: any;
    tiBOMRefDesGridConfiguration: any;
    tiBOMPartRevGridConfiguration: any;
    ncCreationDone: boolean;
    operation: GOperation;
    workOrder: any;
    stateParams: any;
    lastWorkOrder: any;
    lastPartNumber: any;
    validationWarningMessage: any;
    configPromptMessage: string;
    supplierNumberField: boolean;
    validRtn: TestInspectValidationResponseDTO;
    isToolsValidationFail: any;
    skipPartValidation: any;
    skipSupplierValidation: any;
    skipRetestValidation: boolean;
    disableRetestCheckbox: boolean;
    hasDestroyedSerial: boolean;
    serialNumbers: string[];
    assignedSerialNumbers: string[];
    scrapStatusBySerial: any;
    serialNumbersClickOK: any;
    allocateSerialNumbersCompletions: any;
    disOkButton: boolean;
    disableStandardRemarkButton: boolean;
    openNcSnList: any[];
    routeRev: any;
    additionalDataMessage: string;
    disableStartingSN: boolean;
    shopToolsGridConfig: any;
    selectedRowPartNumber: any;
    partNumberField: boolean;
    gridInstanceTemp: any;
    standardTextGridConfig: any;
    standardTextGridData: any;
    BOMPartNumber: any;
    partNumberList: any;
    workOrderList: any;
    selectedDefectOnModal: GDefectCodes;
    defectCodeRowValue: string;
    defectCodeRowData: any;
    preDefCode: GDefectCodes;
    addNewDefCode: boolean;
    copyNewDefCode: boolean;
    isDateCodeEntryVisible: boolean;
    defectCode: string;
    defectCodeList: string[];
    orginalDefectCodeList: GDefectCodes[];
    isQueryParamsChanged: boolean;
    gridRef: any;
    shouldSkipUndefined: boolean;
	standardTextAttachTemplate: number;

    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormComponentInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }
    workOrderOperationStepFind = new LazyLoadedChildHelper<WorkOrderOperationStepsFindFormComponent>();
    @ViewChild(WorkOrderOperationStepsFindFormComponent) set workOrderOperationStepFindComponentInit(element: WorkOrderOperationStepsFindFormComponent) {
        this.workOrderOperationStepFind.componentSetter(element);
    }
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormComponentInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    @ViewChild(NcWorkFlowHoldStatusPromptComponent) set ncWorkFlowStatusInit(element: NcWorkFlowHoldStatusPromptComponent) {
        this.ncWorkFlowStatus.componentSetter(element);
    }
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormComponentComponentInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormComponentComponentInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }
    @ViewChild("standardRemarkAttachmentComponent") standardRemarkAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("resultAttachmentComponent") resultAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('multiDefectGrid') multiDefectDataGrid: GridComponent;
    @ViewChild('shopToolsGrid ') shopToolsDataGrid: GridComponent;
    @ViewChild('tiBOMGrid') tiBOMGrid: GridComponent;
    @ViewChild('tiBOMPartRevGrid ') tiBOMPartRevGrid: GridComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    @ViewChild('resultsHtmlEditor') resultsHtmlEditor: DxHtmlEditorComponent;
    @ViewChild('remarksHtmlEditor') remarksHtmlEditor: DxHtmlEditorComponent;
    @ViewChild('sfeSnCreateConfigModal', { static: false }) sfeSnCreateConfigModal: ElementRef;
    operationFindFormParams: any = {};
    lookUpParams: any = {};
    inspectionQuantity: number;
    serialWorkOrderSelectionLock: boolean;

    // Configuration Creation Modal Properties
    tccTopView: TipQaUiElement[];
    tccMiddleView: TipQaUiElement[];
    tccBottomView: TipQaUiElement[];
    tccData: any;
    lookUpUIElementById: Map<string | number, any>;
    createConfigRowsData: string[];
    snPwadmin: any; // Serial Number Pw Admin data - REQUIRED for TC Detail navigation
    enableDefaultOperationCodeForNewTC: boolean;
    defaultOperationCode: string;
    promptWhenSNAssignTCCreateIsInited: boolean;
    defaultOperationWarningMessage: string;
    skipOperationCodeValidation: boolean;
    skipBomUpperLevelValidation: boolean;
    operationCodeField: boolean;
    NO_TRACEABLE_BOM_FOR_PN: boolean;
    serialNumberValidationFailed: boolean;
    failedSerialList: string[];
    onlyCreateSNUpper: boolean;
    constructor( public domain: TestInspectDomain, public tipSharedService: TipSharedService, public testInspectCreateService: TestInspectCreateService,
        public notificationService: NotificationService, public tcDetailService: TcDetailService, private cdr: ChangeDetectorRef, private ngZone: NgZone, navigationService: NavigationService, router: Router) {
        super('testInspectCreate', domain, tipSharedService, notificationService, navigationService, router);
        this.domain.setUserData(this.userData);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.navigationService.getCurrentParams();
        this.shopDataDisabled = false;
        this.isOperationFail = false;
        this.inspectionQuantity = 0;
        this.shopToolsGridData = [];
        this.shopToolsAdded = [];
        this.shopToolsDeleted = [];
        this.dataObject = {};
        this.showCustom = false;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.dataObject.defectCodeList = [];
        this.defectCodeList = [];
        this.isMultiple = false;
        this.multiDefectGridContainer = 'multiDefectGridContainer';
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.tiBOMGridContainer = 'tiBOMGridContainer';
        this.tiBOMPartRevGridContainer = 'tiBOMPartRevGridContainer';
        this.multiDefectGridCanEdit = true;
        this.validateUnAuthorizedAccess('SNfrmSnTestInsp5');
        this.initProperties();
        this.initMiscObjects();
        this.loadData();
        this.testAccess = this.userData.menuAccessMap.SNfrmSnTestInsp5;
        this.hasCanceledAttachmentBars = false;
        this.isAfterNcCreation = false;
        if (this.testAccess.accessType === "V") {
            this.inspectionViewOnly = true;
        } else {
            this.inspectionViewOnly = false;
        }

        this.loadSnSetup();
        this.getPwadmin(); // Load SN PwAdmin data for TC Detail navigation
        this.addNewDefCode = false;
        this.copyNewDefCode = false;
        this.serialWorkOrderSelectionLock = false;
        this.isQueryParamsChanged = true;
        this.skipRetestValidation = false;
        this.shouldSkipUndefined = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachSettingsObjects();
        this.setEditorConfig();
    }

    setEditorConfig() : void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        setHtmlConfigToComponent(this.remarksHtmlEditor, editorConfig);
        setHtmlConfigToComponent(this.resultsHtmlEditor, editorConfig);
    }

    loadSnSetup(): void {
        this.testInspectCreateService.getSnSetup().subscribe(data => {
            if (data.snSetup) {
                this.domain.snSetup = data.snSetup;
                this.resultToggle("Pass");
            }
        });
    }

    // Get SN PwAdmin Data - REQUIRED for TC Detail navigation (matches IP Inspect and Receiving Inspection)
    getPwadmin(): void {
        const params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        };
        this.testInspectCreateService.getSnPwAdmin(params).subscribe(data => {
            if (data.message) {
                const warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snPwadmin = data.snPwadmin;
            }
        });
    }

    refDesignatorExit(): void {
        // Functionality is not implemented. Added for support of HTML.
    }

    modalResponseYes(): void {
        // Configuration validation responses
        if (this.operationCodeField) {
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            if (this.failedSerialList && this.failedSerialList.length > 0) {
                this.tccData.serialListToSkipValidation.push(this.failedSerialList[0]);
            }
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    clickCancelBOMRevision(): void {
        // Do Nothing.
    }

    clearStandardRemarkModalValue(): void {
        // Do nothing.
    }

    initProperties(): void {
        this.dataObject = {};
        this.dataObject.loginId = this.userData.loginId;
        this.readOnlyPasswordField = true;
        this.dataObject.isPass = true;
        this.allSelected = false;
        this.allowSubmit = false;
        this.dataObject.serialNumberList = [""];
        this.dataObject.selectedSerials = [];
        this.dataObject.component = [];
        this.dataObject.snSetup = {};
        this.dataObject.gWorkOrders = {};
        this.dataObject.operationCustomPopup = {};
        this.isMultiple = false;
        this.isMultiple = false;
        this.isSerialized = false;
        this.dataObject.inspQty = null;
        this.standardRemarkModalValue = null;
        this.tiToolUsageGridConfiguration = null;
        this.parentSerialNumber = null;
        this.dataObject.isRetest = false;
        this.uniqueId = 0;
        this.siteCodesList = [ "", " ", "  " ];
        this.lastSupplier = null;
        this.focusId = null;
        this.BOMRefDesList = null;
        this.BOMPartRev = null;
        this.BOMPartRevList = null;
        this.tiBomRefDesSubmitFn = 'componentRefDesModalSubmit()';
        this.tiBomPartRevisionSubmitFn = 'componentPartRevModalSubmit()';
        this.tiRefDesRowSelected = 'false';
        this.tiPartRevSelected = 'false';
        this.fromGridRefDes = 'false';
        this.fromGridPartRev = 'false';
        this.needsFailChain = false;
        this.warningMessOkEvent = this.defaultWarningOkEvent;
        this.dateCodeEntry = {};
        this.currentDateCodeEntry = {};
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.toggleSerialWorkOrder(true);
        this.validations = this.testInspectCreateService.getValidationOjbect();
        this.dataObject.defectCodeList = [ { "defectCode": '0', "defLongDesc": 'No Defect', "forceFailChain": 'F' } ];
        this.dataObject.selectedDefectCode = { "defectCode": '0', "defLongDesc": 'No Defect', "forceFailChain": 'F' };
        this.dataObject.defectCodeDesc = 'No Defect';
        this.defectCode = this.dataObject.selectedDefectCode.defectCode;
        this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
    }

    initMiscObjects(): void {
        let miscObjects = this.testInspectCreateService.getMiscObjects();
        this.componentDetails = miscObjects.componentDetails;
        this.componentItem = miscObjects.componentItem;
        this.toolNumEntry = miscObjects.toolNumEntry;
    }

    initAttachSettingsObjects(): void {
        let attachSettings = this.testInspectCreateService.getAttachSettings(this.inspectionViewOnly);
        this.instructionAttachSettings = attachSettings.instructionAttachSettings;
        this.resultAttachSettings = attachSettings.resultAttachSettings;
        this.standardRemarkAttachSettings = attachSettings.standardRemarkAttachSettings;
        this.domain.allAttachmentBarSettings = [
            this.instructionAttachSettings,
            this.resultAttachSettings,
            this.standardRemarkAttachSettings
        ];
        this.domain.allAttachmentBarComponents = [
            this.standardRemarkAttachmentComponent,
            this.resultAttachmentComponent
    ];
    }

    resultToggle(selected: string): void {
        if (selected === "Pass") {
            this.dataObject.selectedDefectCode = { "defectCode": '0', "defLongDesc": 'No Defect' };
            this.selectDefectCode();
            this.isMultiple = false;
            this.dataObject.defectQty = 0;
            this.disabledNCCreate = true;
            this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F";
        } else {
            this.dataObject.defectQty = 1;  //Defect qty will be 1 for each selected serial number
            this.disabledNCCreate = this.dataObject.snSetup.usingNcTrace !== "T";
            this.disallowDefectFreeComments = false;
        }
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.recordIsViewOnly || this.inspectionViewOnly;
    }

    defectToggle(e): void {
        this.dataObject.isSingleOrMultipleDefect = e;
    }

    loadData(): void {
        let params: TestInspectCreateSetupRequestDTO = {
            'businessUnit': this.userData.businessUnit,
        };
        this.testInspectCreateService.getTestInspectionSetup(params).subscribe(results => {
            let data = results;
            this.orginalDefectCodeList = data.defectCodeList;
            this.dataObject.defectCodeList = data.defectCodeList;
            this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
            this.dataObject.standardRemarksList = data.standardRemarksList;
            this.dataObject.snSetup = data.snSetup;
            this.BOMulPartRev = data.snSetup.substPartRev;
            if (data.defectCodeList.length > 0) {
                this.dataObject.selectedDefectCode = lodash.cloneDeep(data.defectCodeList[0]);
                this.selectDefectCode();
            } else {
                this.setupRedborders();
            }
            // this.isSerialized = data.isSerialized;
            this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
            this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T";
            this.hideWorkOrderPartRev = data.snSetup.showWoInfoOnInspection === 'F' || this.dataObject.isFailChain;
            this.hidePartRevision = data.snSetup.showItemMasterPartRev === 'F' || this.dataObject.isFailChain;
            this.hideSingle = data.snSetup.disableCompDetails === "T" && data.snSetup.forceCompDetailsByDefect === "F" && data.snSetup.reqCnfmDfctInfo === "F";
            this.allowPrintLabel = this.userData.businessUnitObj.printCsvLblFile === "C";
            this.hideComponentdetail = (data.snSetup.disableCompDetails === "T" && data.snSetup.reqCnfmDfctInfo === "F" && data.snSetup.useRefdesigCompFromBom === "F" && data.snSetup.forceCompDetailsByDefect === "F" && this.forceCompDetail === "F");
            // this.disableRetestCheckbox = this.isSerialized && data.snSetup.setRetstReinspct === "T" && data.snSetup.alwRetstReinspct === "T";
            this.hideGetSupplierBtn = this.dataObject.snSetup.supplierValidate === "D" || this.dataObject.snSetup.componentValidate === "D" || this.dataObject.snSetup.componentSnValidate === "D";
            this.hideDateCodeEntry = !(data.snSetup.allowDateCodeEntry === "T");
            this.isDateCodeEntryVisible = (data.snSetup.allowDateCodeEntry === "T" && data.snSetup.reqCnfmDfctInfo === "T");
            this.disabledNCCreate = this.dataObject.isPass || this.dataObject.snSetup.usingNcTrace !== "T";
            this.multiDefectGridConfig = this.getGridConfiguration();
            this.setupAttachBars(this.resultAttachSettings);
            this.setupAttachBars(this.standardRemarkAttachSettings);
            this.updateDataGripdDefectCodeDropDown();
            this.tiBOMRefDesGridConfiguration = this.gettiBOMRefDesGridConfiguration();
            this.tiBOMPartRevGridConfiguration = this.gettiBOMPartRevGridConfiguration();
            if (this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance") ||
                this.tipSharedService.stateInfoService.getPreviousState().includes("/app/testinspect/testinspectnccreate")) {
                this.componentDetails = this.domain.currentTestInspection.componentDetails;
                this.dataObject = this.domain.currentTestInspection.dataObject;
                this.operation = this.domain.operation;
                this.isMultiple = this.domain.isMultiple;
                this.workOrder = this.domain.workOrder;

                if (!isNullOrUndefined(this.stateParams.ncsn)
                    && this.stateParams.ncsn > 0) {
                    this.ncCreationDone = true;
                    this.dataObject.ncsn = this.stateParams.ncsn;
                    this.isAfterNcCreation = true;
                    this.doTestInspectComplete();
                } else {
                    if (this.domain.snSetup.clearAllTiFields == 'T') {
                        this.clearPartial();
                    }
                    this.resetDefaultFlagsAfterNcCreation();
                }
            }
        });
    }

    gettiBOMRefDesGridConfiguration() {
        $log.info('gettiBOMRefDesGridConfiguration');
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Reference Designator',
                "dataField":    'llRefDesignator'
            } ];
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.tiRefDesRowSelected = lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0]);
        };
        return gridConfig;
    }

    gettiBOMPartRevGridConfiguration() {
        $log.info('gettiBOMPartRevGridConfiguration');
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [
            {
                "alignment":    'center',
                "caption":      'Part Rev',
                "allowEditing": false,
                "dataField":    'partRev'
            }, {
                "alignment":    'center',
                "caption":      'Part Number',
                "allowEditing": false,
                "dataField":    'partNumber'
            } ];
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.tiRefDesRowSelected = lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0]);
        };
        return gridConfig;
    }

    resetDefaultFlagsAfterNcCreation(): void {
        this.dataObject.isPass = true;
        this.isMultiple = false;
        this.dataObject.defectQty = 0;
    }

    setupAttachBars(settings): void {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert === "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments === "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments === "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
    }

    queryWorkOrder(): void {
        this.workOrderFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectWorkOrderFind (selectedRow: WorkOrderFindFormEvent): void {
        if(selectedRow) {
            this.workOrder = selectedRow;
            this.dataObject.workOrder = selectedRow.workOrder;
            this.dataObject.workOrderpartRevision = selectedRow.partRevision;
            this.lastWorkOrder = this.dataObject.workOrder;
            this.dataObject.partNumber = selectedRow.partNumber;
            this.dataObject.itemMasterPartRev = selectedRow.partRevision;
            this.lastPartNumber = this.dataObject.partNumber;
            this.queryParamsChanged();
        }
    }

    toggleSerialWorkOrder(value: boolean): void {
        this.dataObject.isSerialOnly = value;
        this.disableRetestCheckbox = !value;
        if (!value) {
            this.dataObject.selectedSerials = [];
            this.dataObject.inspQty = 0;
        }
    }

    clickSelectSite(): void {
        if (this.componentDetails.supplier && this.componentDetails.supplier.length > 0 && this.componentDetails.supplier !== this.lastSupplier) {
            this.setSiteCodes();
        }
    }

    setSiteCodes(selectSiteCode?: string): void {
        this.lastSupplier = this.componentDetails.supplier;
        let parms: SupplierSiteCodesRequestDTO = {
            "supplier":           this.componentDetails.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        this.testInspectCreateService.getSupplierSiteCodes(parms).subscribe((results) => {
            this.siteCodesList = results.siteCodes || [];
            if (results.message) {
                if (results.message === "Invalid Supplier") {
                    if (this.dataObject.snSetup.supplierValidate === 'V' || this.dataObject.snSetup.supplierValidate === 'N') {
                        this.validationWarningMessage = this.lang().ENTER_VALID_SUPPLIER_SITECODE;
                        this.componentDetails.supplier = "";
                        this.supplierNumberField = true;
                        this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                            this.warningResponse();
                            this.doFocus('supplier');
                        });
                    }
                    if (this.dataObject.snSetup.supplierValidate === 'L') {
                        this.validationWarningMessage = this.lang().YES_NO_SUPPLIER_SITECODE;
                        this.supplierNumberField = true;
                        showModal('#validationWarningMessYesNo');
                    }
                } else {
                    this.validationWarningMessage = results.message;
                    this.supplierNumberField = true;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('supplier');
                    });
                }
            } else {
                if (selectSiteCode) {
                    if (this.siteCodesList.indexOf(selectSiteCode) === -1) {
                        this.siteCodesList.push(selectSiteCode);
                    }
                    this.componentDetails.siteCode = selectSiteCode;
                }
            }
        });
    }

    showOkWarningMessageForTestInspCret(message: string, onOkClick?: Function) {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK).then( () => {
            if(onOkClick) {
                onOkClick();
            }
            if (this.isToolsValidationFail) {
                showModal("#shopDataModal");
                this.isToolsValidationFail = false;
            }
        })
    }

    warningResponse(gridInstance?: any): void {
        // Configuration validation cancellation responses
        if (this.operationCodeField) {
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            if (this.tccData) {
                this.tccData.skipSerialPartValidation = false;
            }
            this.serialNumberValidationFailed = false;
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    componentPartRevModalSubmit(): void {
        // Nothing to Implement.
    }

    gridPartRevModalSubmit(): void {
        // Nothing to Implement.
    }

    getDefectCodeList(): void {
        if (this.dataObject.operationCode && (this.dataObject.operationCode !== this.operation?.operationCode || isObjectNullOrEmpty(this.dataObject.selectedDefectCode))) {
            let self = this;
            let params: TestInspectDefectCodeListRequestDTO = {
                'snSetup':            this.dataObject.snSetup,
                'businessUnit':       this.userData.businessUnit,
                'operationCode':      this.dataObject.operationCode,
                'masterBusinessUnit': this.userData.masterBusinessUnit,
                'goperationHistPk':   this.dataObject.goperationHistPk
            };
            this.testInspectCreateService.getDefectCodeListByOperation(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.showOkWarningMessageForTestInspCret(this.warningMessage);
                } else {
                    self.dataObject.defectCodeList = data.defectCodesList;
                    this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
                    this.isOperationFail = data.gOperation.passFail === "F";
                    if(this.isOperationFail && this.dataObject.snSetup.skipDefectNoPF === 'T') {
                        this.dataObject.defectCodeList = [ { "defectCode": '0', "defLongDesc": 'No Defect' } ];
                        this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
                        self.dataObject.selectedDefectCode = lodash.cloneDeep(self.dataObject.defectCodeList[0]);
                        self.selectDefectCode();
                    } else {
                        this.updateDataGripdDefectCodeDropDown();
                        if (self.dataObject.defectCodeList.length > 0) {
                            this.dataObject.selectedDefectCode = lodash.cloneDeep(self.dataObject.defectCodeList[0]);
                            this.selectDefectCode();
                        } else {
                            let params1: TestInspectCreateSetupRequestDTO = {
                                'businessUnit': this.userData.businessUnit,
                            };
                            this.testInspectCreateService.getTestInspectionSetup(params1).subscribe(results => {
                                this.dataObject.defectCodeList = results.defectCodeList;
                                this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
                                if (results.defectCodeList.length > 0) {
                                    this.dataObject.selectedDefectCode = lodash.cloneDeep(self.dataObject.defectCodeList[0]);
                                    this.selectDefectCode();
                                }
                            });
                        }
                    }
                }
            });
        }
    }

    okButtonClick(): void {
        if (this.isMultiple) {
            this.multiDefectDataGrid.getGridInstance().saveEditData();
        }
        if (this.isMissingCompSNPNForFailChain()) {
            this.warningMessage = 'The selected defect code requires a fail chain.  Component serial or part numbers are missing and are required to continue.';
            this.showOkWarningMessageForTestInspCret(this.warningMessage);
        } else if (this.warnAboutMultipleSerialsForFailChain()) {
            this.warningMessage = 'The defect code selected requires that a fail chain be generated, however, a fail chain transaction cannot be generated on more than one serial number. If a failure chain is needed, then perform this operation on a single serial number.';
            this.showOkWarningMessageForTestInspCret(this.warningMessage);
        } else if (!this.dataObject.inspQty) {
            this.warningMessage = this.lang().INSP_QTY_CAN_NOT_BE_BLANK_OR_ZERO;
            this.showOkWarningMessageForTestInspCret(this.warningMessage);
        } else {
            this.preDoTestInspectComplete();
        }
    }

    isMissingCompSNPNForFailChain(): boolean {
        let missing = false;
        if (this.isNeedsFailChain()) {
            let componentArr = this.dataObject.component;
            if (!this.isMultiple) {
                componentArr = [ this.componentDetails ];
            }
            missing = componentArr.some(row => !row.partNumber || !row.serialNumber);
        }
        return missing;
    }

    isNeedsFailChain(): boolean {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 1 && this.getDefectsForceFailChain());
    }

    warnAboutMultipleSerialsForFailChain(): boolean {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 1 && this.getDefectsForceFailChain());
    }

    getDefectsForceFailChain(): boolean {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.failChainRequired);
        } else {
            let tempCode =  this.dataObject.selectedDefectCode;
            return tempCode && tempCode.forceFailChain === 'T';
        }
    }

    preDoTestInspectComplete(): void {
        let params: TestInspectValidationRequestDTO = this.setBaseParams();
        this.testInspectCreateService.validateTestInspect(params).subscribe(validRtn => {
            this.validRtn = validRtn;
            this.isToolsValidationFail = validRtn.toolsValidationFail ? validRtn.toolsValidationFail : false;
            if (!validRtn.validated && (validRtn.message == "SERIAL_NUM_CANNOT_BE_TRANSACTED")) {
                let stringOfFailedSerials = "";
                for (const field of validRtn.failedSerialNumList) {
                    stringOfFailedSerials += " " + field;
                }
                this.warningMessage = this.getVariMessage("SERIAL_NUM_CANNOT_BE_TRANSACTED");
                this.warningMessage = this.warningMessage.replace("%1%", stringOfFailedSerials);
                this.showOkWarningMessageForTestInspCret(this.warningMessage, this.warningMessOkClick.bind(this));
            }  else if (validRtn.askToContinue) {
                this.warningMessage = this.getVariMessage(validRtn.message) + "\rDo you wish to continue?";
                if (validRtn.validated) {
                    this.warningMessOkEvent = this.pre2DoTestInspectComplete;
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.warningMessOkClick.bind(this), this.warningMessNoClick.bind(this));
                } else if (validRtn.message == "RETEST_INSPECTION_WARNING") {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.allowRetestInspToComplete.bind(this));
                }
            } else if (!validRtn.validated) {
                this.warningMessage = validRtn.message.includes("YES_NO") ? this.getVariMessage(validRtn.message) : validRtn.message;
                if  (validRtn.failedFields?.length > 0) {
                    let stringOfFailedFields = this.getVariMessage(validRtn.failedFields[0]);
                    for (let i = 1; i < validRtn.failedFields.length; i++) {
                        stringOfFailedFields += ", " + this.getVariMessage(validRtn.failedFields[i]);
                    }
                    this.warningMessage = this.getVariMessage(this.warningMessage).replace("%1%", stringOfFailedFields);
                }
                if (this.warningMessage.includes("?")) {
                    this.warningMessOkEvent = this.pre2DoTestInspectComplete;
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.warningMessageYesClick.bind(this), this.warningMessNoClick.bind(this));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage, this.warningMessOkClick.bind(this));
                }
            } else if (validRtn.message && validRtn.messageType == 'ERROR') {
                this.showOkWarningMessageForTestInspCret(validRtn.message, this.warningMessOkClick.bind(this));
            } else {
                this.pre2DoTestInspectComplete();
            }
        });
    }

    allowRetestInspToComplete(): void {
        this.skipRetestValidation = true;
        this.preDoTestInspectComplete();
    }

    setBaseParams(): TestInspectValidationRequestDTO {
        let componentArr = this.dataObject.component;
        if (!this.isMultiple) {
            let selectedDefectCode = this.dataObject.selectedDefectCode;
            this.componentDetails.defectCode = selectedDefectCode ? selectedDefectCode.defectCode : null;
            this.componentDetails.defectQty = this.dataObject.defectQty;
            componentArr = [ this.componentDetails ];
            if (this.componentDetails.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.componentDetails.partNumber);
            }
            if (this.componentDetails.supplier) {
                this.angularDataService.addMRUEntry('supplierMRU', this.componentDetails.supplier);
            }
        }
        componentArr.forEach(row => {
            row.partNumber = row.partNumber ? row.partNumber.toUpperCase() : row.partNumber;
            row.serialNumber = row.serialNumber ? row.serialNumber.toUpperCase() : row.serialNumber;
            row.refDesignator = row.refDesignator ? row.refDesignator.toUpperCase() : row.refDesignator;
            row.dateCode = row.dateCode ? row.dateCode.toUpperCase() : row.dateCode;
            row.heatCode = row.heatCode ? row.heatCode.toUpperCase() : row.heatCode;
            row.lotCode = row.lotCode ? row.lotCode.toUpperCase() : row.lotCode;
            row.traceCode = row.traceCode ? row.traceCode.toUpperCase() : row.traceCode;
            row.supplier = row.supplier ? row.supplier.toUpperCase() : row.supplier;
            row.siteCode = row.siteCode ? row.siteCode.toUpperCase() : row.siteCode;
        });
        const temp: string[] = [];
        this.dataObject.toolUsageData = this.shopToolsAdded;
        this.dataObject.toolUsageData.forEach((item) => {
            temp.push(item.toolNum);
        });

        if (this.dataObject.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.dataObject.partNumber);
        }
        if (this.dataObject.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.dataObject.workOrder);
        }

        this.dataObject.inspPartRevision = this.dataObject.inspPartRevision ? this.dataObject.inspPartRevision.toUpperCase() : "";
        // Extract serial numbers from serial objects for API
        const serialNumbers = this.dataObject.selectedSerials?.map((serial: any) =>
            typeof serial === 'string' ? serial : (serial.serialNumber || serial.serialNum)
        ) || [];

        return {
            "businessUnit":           this.userData.businessUnit,
            "masterBusinessUnit":     this.userData.masterBusinessUnit,
            "workOrder":              this.dataObject.workOrder,
            "operationCode":          this.dataObject.operationCode,
            "stepOrder":              this.dataObject.stepOrder,
            "stepOrderSub":           this.dataObject.stepOrderSub,
            "selectedSerials":        serialNumbers,
            "components":             componentArr,
            "retestInsp":             this.dataObject.isRetest,
            "partNumber":             this.dataObject.partNumber,
            "isPass":                 this.dataObject.isPass,
            "inspectionPartRev":      this.dataObject.inspPartRevision,
            "toolNums":               temp,
            //"operationCustomPopupDTO": customPopupData,
            "inspectionQty":          this.dataObject.inspQty,
            "skipPartValidation":     this.skipPartValidation ? this.skipPartValidation : false,
            "skipSupplierValidation": this.skipSupplierValidation ? this.skipSupplierValidation : false,
            "skipRetestValidation":    this.skipRetestValidation,
            "planNumber":             this.workOrder ? this.workOrder.planNumber : 0,
            "planRevision":           this.workOrder ? this.workOrder.planRevision : 0,
            "goperationHistPk":       null,
            "isMultipleDefect":       this.isMultiple
        };
    }

    pre2DoTestInspectComplete(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if ((this.validRtn.createNc || this.getDefectsForceNC()) && !this.ncCreationDone) {
                if (this.validRtn.message && !this.validRtn.askToContinue) { //A message about Class K / Excessive Rework / Delidding Nonconformance needed.
                    this.warningMessage = this.validRtn.message;
                    this.warningMessOkEvent = this.doCreateNC;
                    this.showOkWarningMessageForTestInspCret(this.warningMessage, this.doCreateNC);
                } else {
                    this.doCreateNC();
                }
            } else {
                this.doTestInspectComplete();
            }
        });
    }

    doTestInspectComplete(): void {
        this.needsFailChain = this.isNeedsFailChain();
        let customPopupRevision = 0;
        if (this.dataObject.operationCustomPopup) {
            customPopupRevision = this.dataObject.operationCustomPopup.revision ? this.dataObject.operationCustomPopup.revision : 0;
        }
        let params = this.setBaseParams();
        let extendParms = {
            "loginId":             this.angularDataService.getUser().getLoginId(),
            "ncsn":                this.dataObject.ncsn,
            "workCenter":          this.dataObject.workCenter,
            "specialInstructions": this.dataObject.specialInstructions,
            "snDefectPopupDTO":    this.dataObject.tIPopup,
            "isFailChain":         this.dataObject.isFailChain,
            "needsFailChain":      this.needsFailChain,
            "failureSn":           this.dataObject.failureSn,
            "failureGrouping":     this.dataObject.failureGrouping,
            "failureParent":       this.dataObject.failureParent,
            "attachmentGrp":       this.dataObject.resultAttachmentGrp,
            "isAttachmentRevised": (this.dataObject.resultAttachmentGrp > 0),
            "resultsMemo":         this.dataObject.resultRemarks,
            "inspectionQty":       this.dataObject.isTraceBySerialNumber ? 1 : this.dataObject.inspQty,
            "snPopupType":         this.operation ? this.operation.snPopupType : "",
            "customPopupRevision": customPopupRevision,
            "itemMasterPartRev":   this.dataObject.itemMasterPartRev,
            // "customElementsData": this.getCustomElementDataToSave(),
            "operator":            this.dataObject.loginId
        };
        let fullParams: TestInspectSaveRequestDTO = lodash.merge(params, extendParms);
        this.saveTestInspect(fullParams);
    }

    saveTestInspect(params: TestInspectSaveRequestDTO) {
        this.testInspectCreateService.saveTestInspect(params).subscribe(response => {
            // Check for ERROR messages - show error and stop processing
            if (response && response.message && response.messageType == "ERROR") {
                this.warningMessage = this.getVariMessage(response.message);
                this.showOkWarningMessageForTestInspCret(this.warningMessage);
                return;
            }

            this.updateDmWhereUsedList();

            // Handle INFO/WARNING messages first, then show woCloseVerificationMsg, then success
            let infoWarningMsgPromise: any = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
            if (response && response.message && (response.messageType == "INFO" || response.messageType == "WARNING")) {
                this.warningMessage = this.getVariMessage(response.message);
                infoWarningMsgPromise = this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }

            infoWarningMsgPromise.then(() => {
                let woCloseVerificationMsgPromise: any = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                if (response && !isNullOrEmpty(response.woCloseVerificationMsg)) {
                    woCloseVerificationMsgPromise = this.messageDialogBoxService.show(response.woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                woCloseVerificationMsgPromise.then(() => {
                this.dataObject.ncsn = null; //Clear out any saved nonconformance.
                if (this.needsFailChain) { //TI record needs to generate a Fail Chain (FC)
                    if (this.isMultiple && !this.dataObject.isMultipleDefectFC) { //Multiple Defects and the parent can have multiple child FCs. Here we setup the first FC and the list of defects to generate the rest.
                        this.dataObject.isMultipleDefectFC = true;
                        this.dataObject.multipleDefectFCList = lodash.cloneDeep(this.dataObject.component.filter(item => item.failChainRequired));
                        this.dataObject.multipleDefectFailureParentSN = response.failureSn;
                        this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;
                        this.dataObject.multipleDefectFailureParentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.multipleDefectFailureParentPartNumber = this.dataObject.partNumber;
                        this.dataObject.parentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.parentPartNumber = this.dataObject.partNumber;
                        this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase();
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber.toUpperCase());
                        this.dataObject.defectFCChildNum++;
                    } else { //TI record is a single defect, thus only one FC child per parent.
                        this.dataObject.parentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                        this.dataObject.parentPartNumber = this.dataObject.partNumber;
                        this.dataObject.partNumber = this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "";
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "");
                        this.dataObject.startingSerial = this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "";
                        this.dataObject.endingSerial = this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "";
                        this.dataObject.failureParent = response.failureSn;
                    }
                    this.dataObject.failureSn = response.failureSn;
                    this.dataObject.failureGrouping = response.failureGrouping;

                    this.dataObject.isFailChain = true;
                    this.dataObject.resultAttachmentGrp = 0;
                    this.dataObject.resultRemarks = '';
                    this.dataObject.orderNum = null;
                    this.dataObject.inspPartRevision = '';
                    this.dataObject.isPass = true;
                    this.isMultiple = false;
                    this.dataObject.isSingleOrMultipleDefect = "single";
                    this.resultToggle("Pass");
                    this.clearComponents();
                    this.clearPopups();
                    this.setRetestReinspect(this.dataObject.selectedSerials);
                    this.dataObject.toolUsageData = [];
                    this.hidePartRevision = true;
                    this.hideWorkOrderPartRev = true;
                    //clear serial list used to select on the modal screen.
                } else { //This TI does not need to generate another Fail Chain (FC).  If we are doing multiple FCs then generate the next FC defect.
                    if (this.dataObject.isMultipleDefectFC && this.dataObject.defectFCChildNum < this.dataObject.multipleDefectFCList.length) {
                        this.dataObject.parentSerialNumber = this.dataObject.multipleDefectFailureParentSerialNumber;
                        this.dataObject.parentPartNumber = this.dataObject.multipleDefectFailureParentPartNumber;
                        this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase();
                        this.dataObject.selectedSerials.length = 0;
                        this.dataObject.selectedSerials.push(this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber.toUpperCase());
                        this.dataObject.defectFCChildNum++;
                        this.dataObject.failureSn = response.failureSn;
                        this.dataObject.failureGrouping = response.failureGrouping;
                        this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;

                        this.dataObject.isFailChain = true;
                        this.dataObject.resultAttachmentGrp = 0;
                        this.dataObject.resultRemarks = '';
                        this.dataObject.orderNum = null;
                        this.dataObject.inspPartRevision = '';
                        this.dataObject.isPass = true;
                        this.isMultiple = false;
                        this.dataObject.isSingleOrMultipleDefect = "single";
                        this.showSingleMultiple = false;
                        this.resultToggle("Pass");
                        if (this.domain.snSetup.clearAllTiFields == 'T') {
                            this.clearPartial();
                        } else {
                            this.clearComponents();
                        }
                        this.clearPopups();
                        this.setRetestReinspect(this.dataObject.selectedSerials);
                        this.dataObject.toolUsageData = [];
                        this.hidePartRevision = true;
                        this.hideWorkOrderPartRev = true;
                    } else {
                        if (this.domain.snSetup.clearAllTiFields == 'T') {
                            this.clearPartial();
                        } else {
                            this.clearComponents();
                            if (this.isAfterNcCreation) {
                                this.resetDefaultFlagsAfterNcCreation();
                            }
                            //if pass clear failure chain info
                            this.dataObject.failureSn = null;
                            this.dataObject.failureGrouping = null;
                            this.dataObject.isFailChain = false;
                            this.dataObject.parentSerialNumber = null;
                            this.dataObject.parentPartNumber = null;
                        }
                    }
                }
                this.isAfterNcCreation = false;
                this.deleteToolList();
                this.showCompletionModal();
                this.queryParamsChanged();
                this.skipRetestValidation = false;
                });
            });
        });
    }

    showCompletionModal(): void {
        this.validationWarningMessage = this.lang().RECORD_UPDATED_SUCCESSFULLY;
        setTimeout(()=>{
            showModal("#validationWarningMess");
        }, 1000);
    }

    getDefectsForceNC(): boolean {
        if (this.isMultiple) {
            return this.dataObject.component.some(item => item.ncRequired);
        } else {
            let tempCode =  this.dataObject.selectedDefectCode;
            return tempCode && tempCode.forceNcCreation === 'T';
        }
    }

    showSerials(): void {
        this.loadSerials();
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event, this.shouldSkipUndefined);
    }

    getSelectedSerials(): void {
        if (this.dataObject.startingSerial && this.dataObject.startingSerial != null && this.dataObject.startingSerial != "" && this.dataObject.workOrder && this.dataObject.workOrder != null && this.dataObject.workOrder != "") {
            let params: GetGSerialAssignRecordsRequestDTO = {
                "workOrder":      this.dataObject.workOrder,
                "businessUnit":   this.userData.businessUnit,
                "operation":      this.dataObject.operationCode,
                "stepOrder":      this.dataObject.stepOrder,
                "subStepOrder":   this.dataObject.stepOrderSub,
                "startingSerial": this.dataObject.startingSerial,
                "endingSerial":   this.dataObject.endingSerial,
                "partNumber":     this.dataObject.partNumber
            };

            this.testInspectCreateService.getGSerialAssignRecords(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.showOkWarningMessageForTestInspCret(this.warningMessage);
                } else if (data.gSerialSelectedListWithConfig) {
                    // CRITICAL FIX: Backend now returns full objects with configCreated flag
                    // This allows detecting existing configs and navigating directly to TC Detail
                    this.dataObject.selectedSerials = data.gSerialSelectedListWithConfig.map((serial: any) => ({
                        serialNumber: serial.serialNum,
                        serialNum: serial.serialNum,
                        configCreated: serial.configCreated,
                        partNumber: serial.partNumber,
                        workOrder: serial.workOrder,
                        businessUnit: serial.businessUnit
                    }));

                    this.dataObject.inspQty = this.dataObject.selectedSerials.length;
                    if(data.gSerialSelectedListWithConfig.length > 0) {
                        this.turnSerialNumberModeOn();
                    }
                    let reinspect = false;
                    if (!data.gSerialUnassigned) {
                        data.gSerialUnassigned = [];
                    }
                    if (!this.dataObject.selectedSerials) {
                        this.dataObject.selectedSerials = [];
                    }
                    let isSelectedSerialUnassign = false;
                    for (const serial of this.dataObject.selectedSerials) {
                        if (!data.gSerialUnassigned.includes(serial.serialNum)) {
                            reinspect = true;
                        }
                        if (data.gSerialUnassigned.includes(serial.serialNum)) {
                            isSelectedSerialUnassign = true;
                        }
                    }
                    this.shouldSkipUndefined = !(reinspect && isSelectedSerialUnassign);
                    reinspect = reinspect && isSelectedSerialUnassign ? null : reinspect;
                    if (reinspect && this.domain.snSetup && this.domain.snSetup.setRetstReinspct == "T") {
                        this.dataObject.isRetest = true;
                        this.disableRetestCheckbox = this.domain.snSetup.alwRetstReinspct == "T";
                    } else {
                        this.dataObject.isRetest = false;
                    }
                } else if (data.gSerialSelectedList) {
                    // Fallback: Handle old format (List<String>) for backwards compatibility
                    // Preserve configCreated flags from existing selectedSerials
                    const previousConfigFlags = new Map<string, string>();
                    if (this.dataObject.selectedSerials) {
                        for (let serial of this.dataObject.selectedSerials) {
                            if (serial.serialNumber && serial.configCreated) {
                                previousConfigFlags.set(serial.serialNumber, serial.configCreated);
                            }
                        }
                    }

                    // Update with new serial list from backend
                    this.dataObject.selectedSerials = data.gSerialSelectedList;

                    // Restore configCreated flags
                    if (previousConfigFlags.size > 0) {
                        for (let serial of this.dataObject.selectedSerials) {
                            if (serial.serialNumber && previousConfigFlags.has(serial.serialNumber)) {
                                serial.configCreated = previousConfigFlags.get(serial.serialNumber);
                            }
                        }
                    }

                    this.dataObject.inspQty = this.dataObject.selectedSerials.length;
                    if(data.gSerialSelectedList.length > 0) {
                        this.turnSerialNumberModeOn();
                    }
                    let reinspect = false;
                    if (!data.gSerialUnassigned) {
                        data.gSerialUnassigned = [];
                    }
                    if (!this.dataObject.selectedSerials) {
                        this.dataObject.selectedSerials = [];
                    }
                    let isSelectedSerialUnassign = false;
                    for (const serial of this.dataObject.selectedSerials) {
                        if (!data.gSerialUnassigned.includes(serial)) {
                            reinspect = true;
                        }
                        if (data.gSerialUnassigned.includes(serial)) {
                            isSelectedSerialUnassign = true;
                        }
                    }
                    this.shouldSkipUndefined = !(reinspect && isSelectedSerialUnassign);
                    reinspect = reinspect && isSelectedSerialUnassign ? null : reinspect;
                    if (reinspect && this.domain.snSetup && this.domain.snSetup.setRetstReinspct == "T") {
                        this.dataObject.isRetest = true;
                        this.disableRetestCheckbox = this.domain.snSetup.alwRetstReinspct == "T";
                    } else {
                        this.disableRetestCheckbox = false;
                    }
                }
            });
        } else {
            this.getWorkOrder();
            this.disableRetestCheckbox = false;
            this.shouldSkipUndefined = false;
        }
    }

    loadSerials() {
        let params: GetGSerialAssignRecordsRequestDTO = {
            "workOrder":    this.dataObject.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    this.dataObject.operationCode,
            "stepOrder":    this.dataObject.stepOrder,
            "subStepOrder": this.dataObject.stepOrderSub,
        };

        this.testInspectCreateService.getGSerialAssignRecords(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.showOkWarningMessageForTestInspCret(this.warningMessage);
            } else {
                showModal("#serialCompletionModal");
            }
            this.hasDestroyedSerial = false;
            if (data.serializedWorkOrder) {
                this.isSerialized = true;
                this.serialNumbers = [];
                this.assignedSerialNumbers = [];
                this.serialNumbers = data.gSerialUnassigned;
                this.scrapStatusBySerial = {};
                for (let key in data.gSerialAssignList) {
                    this.scrapStatusBySerial[data.gSerialAssignList[key].serialnum] = data.gSerialAssignList[key].isScrapped;
                }
                for (let key in this.scrapStatusBySerial) {
                    this.hasDestroyedSerial = this.hasDestroyedSerial ? this.hasDestroyedSerial : this.scrapStatusBySerial[key];
                }
                this.serialNumbersClickOK = this.allocateSerialNumbersCompletions;
                if (this.serialNumbers && this.serialNumbers.length > 0) {
                    if (this.serialNumbers.length == 1) {
                        this.assignedSerialNumbers = lodash.cloneDeep(this.serialNumbers);
                        this.serialNumbers.splice(0);
                    }
                }
                if (this.dataObject.isTraceBySerialNumber) {
                    if (this.assignedSerialNumbers && this.assignedSerialNumbers.length > 0) {
                        this.dataObject.inspQty = this.assignedSerialNumbers.length;
                        if (this.dataObject.selectedSerials == undefined) {
                            this.dataObject.selectedSerials = [];
                        }
                        for (const serial of this.assignedSerialNumbers) {
                            this.dataObject.selectedSerials.push(serial);
                        }
                    } else {
                        this.dataObject.inspQty = 0;
                    }
                    if (this.assignedSerialNumbers.length == 0 && (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length == 0)) {
                        this.disOkButton = true;
                    }
                }
            }
            this.disableRetestCheckbox = this.isSerialized && this.dataObject.snSetup.setRetstReinspct === "T" && this.dataObject.snSetup.alwRetstReinspct === "T";
        });
    }

    clickGetSupplierFromReceiver(): void {
        if (this.componentDetails.serialNumber && this.componentDetails.serialNumber.length > 0 && this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0) {
            let params: SupplierFromReceiverRequestDTO = {
                "serialnum":    this.componentDetails.serialNumber.toUpperCase(),
                "partNumber":   this.componentDetails.partNumber.toUpperCase(),
                "businessUnit": this.userData.businessUnit
            };
            this.testInspectCreateService.getSupplierFromReceiver(params).subscribe(results => {
                this.componentDetails.supplier = results.supplier;
                this.setSiteCodes(results.siteCode);
            });
        } else {
            this.warningMessage = "You must enter both a Component Part Number and Component Serial Number to be able to pull in a Supplier and Supplier Site from a matching Receiver Number.";
            this.showOkWarningMessageForTestInspCret(this.warningMessage);
        }
    }

    clearPartial(clearAll = false): void {
        $log.info('Reset Partial Data');
        this.dataObject.isRetest = false;
        this.disableRetestCheckbox = false;
        this.dataObject.serialNumberList = null;
        this.dataObject.workCenter = null;
        this.dataObject.partNumber = null;
        this.dataObject.resultRemarks = '';
        this.resultAttachSettings.attachmentGrp = 0;
        this.dataObject.resultAttachmentGrp = 0;
        this.dataObject.itemMasterPartRev = null;
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.dataObject.workOrder = null;
        this.dataObject.stepOrderSub = null;
        this.dataObject.stepOrder = null;
        this.dataObject.selectedDefectCode = { "defectCode": '0', "defLongDesc": 'No Defect' };
        this.dataObject.workOrderpartRevision = "";
        this.selectDefectCode();
        this.dataObject.startingSerial = null;
        this.dataObject.endingSerial = null;
        this.dataObject.inspPartRevision = null;
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.operatorResponsible = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.heatCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;
        this.isMultiple = false; //set to single Defect
        this.dataObject.isPass = true;
        this.dataObject.component = [];
        //TODO clearing dateCodeEntry, clear other values once this is saved properly.
        this.currentDateCodeEntry = {};
        this.serialWorkOrderSelectionLock = false;
        this.ncCreationDone = false;
        this.skipRetestValidation = false;
        this.shouldSkipUndefined = false;
        if (!clearAll && this.operation?.attachmentGrpTemplate) {
            this.copyAttachmentsFromOperation(this.operation.businessUnit, this.operation.attachmentGrpTemplate);
        }
    }

    clearAll(): void {
        this.clearPartial(true);
        this.dataObject.loginId = this.userData.loginId;//set to current user
        this.dataObject.password = "";
        this.dataObject.operationCode = null;
        this.dataObject.failureSn = null;
        this.dataObject.failureGrouping = null;
        this.dataObject.isFailChain = false;
        this.dataObject.parentSerialNumber = null;
        this.dataObject.parentPartNumber = null;
        this.clearComponents();
        this.resetDefectCodeAndOperationCode();
    }

    clearComponents(): void {
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.heatCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;
        this.componentDetails.operatorResponsible = null;
        this.dataObject.selectedDefectCode = { "defectCode": '0', "defLongDesc": 'No Defect' };
        this.selectDefectCode();
        this.dataObject.defectQty = 0;
        this.dataObject.component = [];
        this.isOperationFail = false;
        this.ncCreationDone = false;
    }

    okButtonDisable(): boolean {
        return !this.dataObject.workOrder || !this.dataObject.operationCode || !this.dataObject.partNumber;
    }

    selectDefectCode(): void {
        //$log.info("selectDefectCode::dataObject.selectedDefectCode", angular.fromJson(this.dataObject.selectedDefectCode));
        let tempCode = this.dataObject.selectedDefectCode;
        if (tempCode) {
            this.dataObject.defectCodeDesc = tempCode.defLongDesc;
            this.defectCode = tempCode.defectCode;
        } else {
            this.dataObject.defectCodeDesc = '';
            this.defectCode = null;
        }
        if (tempCode.defectCode) {
            this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0";
        } else {
            this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F";
        }
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments || this.recordIsViewOnly || this.inspectionViewOnly;
        this.setupRedborders(tempCode);
        if (tempCode) {
            this.setVisibleComponent(tempCode);
        }
        this.setStandardButton(tempCode);
    }

    setupRedborders(selectedDefect?: any): void {
        this.validations.inspPartRev.required = this.dataObject.snSetup.showInspectionPartRev === "T";
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "V";
        this.validations.comSiteCode.required = (this.dataObject.snSetup.supplierValidate === "V" && this.userData.businessUnitObj.activateSupplierBySiteCode === 'T');
        this.validations.defCode.required = this.dataObject.snSetup.defectValidate === "V";
        this.validations.reqTool.required = this.dataObject.snSetup.gageValidate === "V";

        if (selectedDefect) {
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T"));
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
            this.validations.comSn.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
        } else {
            this.validations.comPartNumber.required = this.dataObject.snSetup.componentValidate === "V";
            this.validations.comRefDes.required = false;
            this.validations.comSn.required = false;
        }
    }

    //settings that need the selected defect for correct calculations
    setVisibleComponent(selectedDefect: any): void {
        let compDefect: boolean = false;
        if (selectedDefect) {
            compDefect = selectedDefect.componentDefect === "F";
        }
        this.hideSingle = this.dataObject.snSetup.disableCompDetails === "T" && this.dataObject.snSetup.forceCompDetailsByDefect === "F" &&
            this.dataObject.snSetup.reqCnfmDfctInfo === "F" && compDefect;
    }

    setStandardButton(selectedDefect: any): void {
        let compDefect: boolean = false;
        if (selectedDefect) {
            compDefect = selectedDefect.defectCode === "0";
        }
        this.disableStandardRemarkButton = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && compDefect;
    }

    printLabel() {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST",
                name: 'sn/downloadCSV',
                fields: { 'data': JSON.stringify(this.prepParamsForReport()) }});

        });
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + '/sn/downloadCSV';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);
    //     this.warningMessage = this.lang().CSV_CREATED;
    //     angular.element('#warningMess').modal('show');

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport(): TestInspectionCSVGenerateRequestDTO {
        let params: TestInspectionCSVGenerateRequestDTO = {};
        params.operator = this.dataObject.loginId ? this.dataObject.loginId : "";
        params.operationCode = this.dataObject.operationCode ? this.dataObject.operationCode : "";
        params.serialNumber = (this.dataObject.serialNumberList && this.dataObject.startingSerial ) ? this.dataObject.startingSerial : "";
        params.partNumber = this.dataObject.partNumber ? this.dataObject.partNumber : "";
        params.defectCode = this.dataObject.selectedDefectCode.defectCode ? this.dataObject.selectedDefectCode.defectCode : "";
        params.defectDesc = this.dataObject.selectedDefectCode.defLongDesc ? this.dataObject.selectedDefectCode.defLongDesc : "";
        params.retest = this.dataObject.isRetest ? "T" : "F";
        params.comments = this.dataObject.resultRemarks ? this.dataObject.resultRemarks : "";

        return params;
    }

    createTimeStamp(): void {
        $log.info('createTimeStamp()');
        let currentTime: string = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData: any = super.getUser().getUserData();
        let timeStamp: string = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        let input: HTMLTextAreaElement = document.getElementById("resultsMemo") as HTMLTextAreaElement;

        if (input == undefined) {
            return;
        }
        let scrollPos: number = input.selectionStart;
        let pos: number = 0; // holds current cursor position

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.dataObject.resultRemarks;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        let front: string = remarks ? remarks.substring(0, pos) : ''; // text before the cursor (plus \n)
        let back: string = remarks ? remarks.substring(pos, remarks.length) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;

        // put cursor at next position after time stamp
        input.selectionStart = pos + 1;
        input.selectionEnd = pos + 1;
        input.focus();
        input.scrollTop = scrollPos;
        this.dataObject.resultRemarks = input.value || '';
    }

    navToTCDetail(): void {
        this.clickConfiguration();
    }

    clickConfiguration(): void {
        // Check if we have serial numbers to work with
        if (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length === 0) {
            // No serials selected - show warning
            this.showWarningMessage('Please select or assign serial numbers before accessing traceable configuration.');
            return;
        }

        let selectedSerials = this.dataObject.selectedSerials;

        if (selectedSerials.length > 1) {
            this.createTc();
        } else if (selectedSerials.length == 1) {
            if (selectedSerials[0].configCreated === 'T') {
                this.navigateToTcDetail(selectedSerials[0]);
            } else {
                this.createTc();
            }
        }
    }

    navigateToTcDetail(selectedSerial: any): void {
        const params = {
            serialNum: selectedSerial.serialNumber || selectedSerial,
            partNumber: this.dataObject.partNumber,
            workOrder: this.dataObject.workOrder,
            snSetup: this.domain.snSetup,
            snPwadmin: this.snPwadmin,
            accessType: 'E',
            stateToReturn: '/app/testinspect/testinspectcreate'
        };

        this.navigate(['/app/traceableconfiguration/tcdetail'], params);
    }

    createTc(): void {
        // EXACT same pattern as Receiving Inspection - traceableResult.component.ts:1147-1158
        this.tccData = {};
        this.tccTopView = this.testInspectCreateService.getTccTop(this);
        this.tccMiddleView = this.testInspectCreateService.getTccMiddle(this);
        this.tccBottomView = this.testInspectCreateService.getTccBottom(this);
        let combinedArrayOfAllSection = [this.tccTopView, this.tccMiddleView, this.tccBottomView];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);

        // Initialize config
        this.initCreateConfig();

        // Assign data sources
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);

        // Show modal - EXACTLY like Receiving Inspection does it (no NgZone, no Bootstrap manipulation)
        showModal(this.sfeSnCreateConfigModal.nativeElement);
    }

    initCreateConfig(): void {
        // Store selected serials for config creation
        this.createConfigRowsData = this.dataObject.selectedSerials || [];
        this.startCreateConfig();
    }

    startCreateConfig(): void {
        this.tccData.workOrder = this.dataObject.workOrder || (this.domain.snSetup ? this.domain.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.dataObject.partNumber;
        this.tccData.partRevision = this.dataObject.inspPartRevision || (this.domain.snSetup ? this.domain.snSetup.substPartRev : 'N/A');
        this.tccData.serialNumberList = [];

        // Populate serial list from selected serials
        if (this.createConfigRowsData && this.createConfigRowsData.length > 0) {
            for (let serial of this.createConfigRowsData) {
                if (serial) {
                    // CRITICAL FIX: Extract string serial number from object (Phase 8 compatibility)
                    // Backend expects List<String>, not List<Object>
                    const serialObj = serial as any;
                    const serialNumber = serialObj.serialNum || serialObj.serialNumber || serial;
                    this.tccData.serialNumberList.push(serialNumber);
                }
            }
            this.tccData.quantity = this.createConfigRowsData.length;
        }

        // Set lot/date/heat/trace codes - For Test/Inspection, set to empty strings
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';

        this.tccData.serialListToSkipValidation = [];
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.domain.snSetup && this.domain.snSetup.operationValidate == 'V' ? true : false;

        // Set operation code from dataObject if available
        this.tccData.operationCode = this.dataObject.operationCode || '';

        if (this.domain.snSetup && this.domain.snSetup.activateTraceItemConfig == 'T') {
            // TODO: enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.get("tccLotCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccDateCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccHeatCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccTraceCode").isReadOnly = false;
        }

        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';

        this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC || 'Use default operation code for TC?';

        // Assign data sources AFTER data is populated
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);

        // Get user preferences for default operation code
        this.getUserPreference().then(() => {
            if (this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited) {
                this.tipSharedService.messageDialogBoxService.show(this.defaultOperationWarningMessage, MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if (res == MESSAGE_DIALOG_BOX.YES) {
                        this.useDefaultOpCode(true);
                    } else {
                        this.useDefaultOpCode(false);
                    }
                });
            } else if (this.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(true);
            } else if (!this.enableDefaultOperationCodeForNewTC) {
                this.useDefaultOpCode(false);
            }
        });
    }

    getUserPreference(): Promise<void> {
        let params: UserSettingsRequestDTO = {
            "loginId": this.userData.loginId,
        };
        return firstValueFrom(this.testInspectCreateService.getUserPref(params)).then(result => {
            if (result.ldata) {
                let userPrefdata = JSON.parse(result.ldata);
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
            }
        }).catch(() => {
            // If getUserPref fails, use defaults
            this.enableDefaultOperationCodeForNewTC = false;
            this.defaultOperationCode = '';
            this.promptWhenSNAssignTCCreateIsInited = false;
        });
    }

    useDefaultOpCode(confirmUse: boolean): void {
        if (!confirmUse) {
            this.tccData.operationCode = this.domain.snSetup?.defaultOpcodeConfig || '';
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
    }


    // Add stub methods that TcDetailService might try to call
    openOperationFind(): void {
        // Stub method for TcDetailService
    }

    assignViewDataSourcesTc(tccTopView, tccMiddleView, tccBottomView): void {
        this.assignUILayoutDataSources(tccTopView);
        this.assignUILayoutDataSources(tccMiddleView);
        this.assignUILayoutDataSources(tccBottomView);
    }

    showWarningMessage(message: string): void {
        // Use existing warning message infrastructure
        this.warningMessage = message;
        showModal('#warningMess');
    }

    createTCConfig(): void {
        // Match Receiving Inspection pattern exactly - call createConfig with backend integration
        this.createConfig();
    }

    createConfig(useTraceableBomConfirmed?: boolean): void {
        $log.info("createConfig");
        // Ask user to use traceable config BOM
        if (!useTraceableBomConfirmed) {
            // Check if prompt is configured (using snSetup as fallback if snPwadmin not available)
            const promptUserForBom = (this.domain.snSetup as any)?.promptUserForBom || 'F';
            if (this.tccData.useTraceBom === 'F' && promptUserForBom === 'T') {
                this.tipSharedService.messageDialogBoxService.show(this.lang().DO_YOU_WANT_TO_USE_BOM, MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if (res == MESSAGE_DIALOG_BOX.YES) {
                        this.useTraceableBOM(true);
                    } else {
                        this.useTraceableBOM(false);
                    }
                });
                return;
            }
        }

        let params: TcCreateRequestDTO = lodash.cloneDeep(this.tccData);
        params.partRevision = this.dataObject.inspPartRevision || (this.domain.snSetup ? this.domain.snSetup.substPartRev : 'N/A');
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;

        this.testInspectCreateService.createTc(params).subscribe((data: any) => {
            this.failedSerialList = [];
            if (data.message) {
                if (data.message == "INVALID_OPERATION_CODE") {
                    if (this.domain.snSetup.operationValidate === 'V' || this.domain.snSetup.operationValidate === 'N') {
                        let warningMessage = this.lang().WARNING_ENTER_VALID_OPERATION_CODE;
                        this.tccData.operationCode = "";
                        this.operationCodeField = true;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.warningResponse();
                        });
                    }
                    if (this.domain.snSetup.operationValidate === 'L') {
                        let warningMessage = this.lang().SOFT_OPERATION_CODE_YES_NO;
                        this.operationCodeField = true;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.modalResponseYes();
                            } else {
                                this.warningResponse();
                            }
                        });
                    }
                } else if (data.message == "NO_TRACEABLE_BOM_FOR_PN") {
                    let warningMessage = this.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.NO_TRACEABLE_BOM_FOR_PN = true;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.modalResponseYes();
                        } else {
                            this.warningResponse();
                        }
                    });
                } else if (data.message == "INVALID_SERIAL_NUM") {
                    this.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if (this.failedSerialList.length > 0) {
                        serial = this.failedSerialList[0]; // Always display error for first failed serial in list
                    }
                    if (this.domain.snSetup.cnfgUSnValidate === 'V') {
                        let warningMessage = this.lang().PREVENT_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        warningMessage = warningMessage.replace("%1%", this.tccData.partNumber);
                        warningMessage = warningMessage.replace("%2%", serial);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                            this.warningResponse();
                        });
                    }
                    if (this.domain.snSetup.cnfgUSnValidate === 'L') {
                        let warningMessage = this.lang().WARN_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        warningMessage = warningMessage.replace("%1%", this.tccData.partNumber);
                        warningMessage = warningMessage.replace("%2%", serial);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.modalResponseYes();
                            } else {
                                this.warningResponse();
                            }
                        });
                    }
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                // Success - configuration created!
                // Close the modal
                hideModal(this.sfeSnCreateConfigModal.nativeElement);

                // Update selectedSerials with configCreated status
                // Backend returns assignedSerialNumberList (not receiverSerialNumberList) for Test/Inspection
                const serialListFromBackend = data.assignedSerialNumberList || data.receiverSerialNumberList || [];

                if (this.dataObject.selectedSerials && serialListFromBackend && serialListFromBackend.length > 0) {
                    // selectedSerials might be array of strings ["SD122"] or array of objects [{serialNumber: "SD122"}]
                    // Convert to objects if needed
                    const updatedSerials: any[] = [];
                    for (let i = 0; i < this.dataObject.selectedSerials.length; i++) {
                        let selectedSerial = this.dataObject.selectedSerials[i];

                        // Get serial number (might be string or object)
                        let serialNumber: string;
                        if (typeof selectedSerial === 'string') {
                            serialNumber = selectedSerial;
                        } else {
                            serialNumber = selectedSerial.serialNumber || selectedSerial.serialNum;
                        }

                        // Find matching serial in backend response
                        let matchingBackendSerial = serialListFromBackend.find((s: any) =>
                            (s.serialNumber === serialNumber || s.serialNum === serialNumber)
                        );

                        if (matchingBackendSerial) {
                            // Create object with configCreated flag from backend response
                            updatedSerials.push({
                                serialNumber: serialNumber,
                                serialNum: serialNumber,
                                configCreated: matchingBackendSerial.configCreated,
                                partNumber: matchingBackendSerial.partNumber,
                                workOrder: matchingBackendSerial.workOrder,
                                businessUnit: matchingBackendSerial.businessUnit
                            });
                        } else {
                            // Keep original if not found in response
                            updatedSerials.push(selectedSerial);
                        }
                    }

                    // Replace selectedSerials with updated objects
                    this.dataObject.selectedSerials = updatedSerials;
                }

                // Navigate to TC Detail after successful config creation
                if (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 0) {
                    const firstSerial = this.dataObject.selectedSerials[0];
                    this.navigateToTcDetail(firstSerial);
                }
            }
        }, (error: any) => {
            let errorMessage = 'Failed to create traceable configuration. ';
            if (error.error && error.error.message) {
                errorMessage += error.error.message;
            } else if (error.message) {
                errorMessage += error.message;
            } else if (error.statusText) {
                errorMessage += `${error.status} ${error.statusText}`;
            }
            this.showWarningMessage(errorMessage);
        });
    }

    useTraceableBOM(confirmUse: boolean): void {
        if (!confirmUse) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        this.createConfig(true);
    }

    hideSerialBtn(): boolean {
        return !this.dataObject.workOrder || !this.dataObject.operationCode;
    }

    clickSubmitSN(allowOpenNc: boolean = false): void {
        this.dataObject.serialNumberList = this.assignedSerialNumbers;
        this.openNcSnList = [];
        let params: OpenNcSnListRequestDTO = {
            "workOrder":     this.dataObject.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "serialNumbers": this.dataObject.serialNumberList,
        };
        this.testInspectCreateService.getOpenNcSnList(params).subscribe(result => {
            this.openNcSnList = result.openNcList;
            if (this.openNcSnList && this.openNcSnList.length == 0) {
                //if no openSn, just complete
                if (this.dataObject.serialNumberList) {
                    this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                }
            } else {
                //if warn is true and allowOpen is true, display warning modal to decide if they proceed.
                if (this.operation?.warnOfOpenNc == "T" && this.operation.allowProWOpennc == "T" && !allowOpenNc) {
                    this.warningMessage = this.lang().WARN_MSG_WHEN_OPEN_NC.replace("%1%", this.openNcSnList.toString());
                    showModal("#openNCSNproceedModal");
                }   // eslint-disable-line
                //if warn is true allowOpen is false, show "not allowed" modal
                else if (this.operation?.warnOfOpenNc == "T" && this.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.lang().PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    showModal("#openNCSNNotAllowedModal");
                }  // eslint-disable-line
                //if allowOpen is still false show "not allowed" modal
                else if (this.operation?.warnOfOpenNc == "F" && this.operation.allowProWOpennc == "F") {
                    this.warningMessage = this.lang().PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", this.openNcSnList.toString());
                    showModal("#openNCSNNotAllowedModal");
                }  // eslint-disable-line
                //if warn is false, and allow is true, just do it.
                else if ((this.operation?.warnOfOpenNc == "F" && this.operation.allowProWOpennc == "T") || allowOpenNc) {
                    if (this.dataObject.serialNumberList) {
                        this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                    }
                }
            }
            this.skipRetestValidation = false;
        });
    }

    checkforNotCompeteSnOperations(serialNumberList: string[]): void {
        if ("T" == this.operation?.preventIfPriorIncomplete) {
            let openParams: WorkOrderSnOperationsListRequestDTO = {
                "workOrder":     this.dataObject.workOrder,
                "auditTrailRevision": this.routeRev,
                "businessUnit":  this.userData.businessUnit,
                "serialNumList": this.assignedSerialNumbers,
                "operationCode": this.dataObject.operationCode,
                "stepOrder":     this.dataObject.stepOrder,
                "stepOrderSub":  this.dataObject.stepOrderSub,
            };

            this.testInspectCreateService.getNotCompleteSnOperations(openParams).subscribe(result => {
                this.warningMessage = "";
                this.additionalDataMessage = "";
                if (result.snOperationList.length > 0) {
                    var snOpList = this.sortSerialNum(result.snOperationList);
                    for (var i = 0; i < snOpList.length; i++) {//go through the list
                        var serialNum = snOpList[i].serialNum;
                        var serialNumOpList = snOpList[i].operationList.length > 0 ? snOpList[i].operationList : null;
                        var message = "";
                        if (serialNumOpList) {
                            message += this.lang().SERIAL_NUMBER + " " + serialNum + ":\n";
                            for (var j = 0; j < serialNumOpList.length; j++) {
                                var opMessage = this.lang().OPERATION + ": " + serialNumOpList[j].operationCode
                                    + this.lang().STEP_ORDER + ": " + serialNumOpList[j].stepOrder
                                    + this.lang().SUB_STEP + ": " + serialNumOpList[j].stepOrderSub;
                                if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection
                                    && serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.lang().NEEDS_MFG_AND_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection) {
                                    opMessage += " " + this.lang().NEEDS_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.lang().NEEDS_MANUFACTURE_SIGNOFF;
                                } else {
                                    opMessage += " " + this.lang().NEEDS_TO_BE_COMPLETED;
                                }
                                opMessage += "\n";
                                message += opMessage;
                            }
                            this.additionalDataMessage += message;
                        }
                    }
                    if (this.additionalDataMessage != "") {
                        this.warningMessage += this.lang().SN_OPERATIONS_NOT_COMPLETED;
                        showModal("#notCompleteSnOperations");
                    }
                    this.selectedSerialNumberListUpdate(serialNumberList);
                } else {
                    this.selectedSerialNumberListUpdate(serialNumberList);
                }
            });
        } else {
            this.selectedSerialNumberListUpdate(serialNumberList);
        }
    }

    selectedSerialNumberListUpdate(selectedSerialNumbers: string[]): void {
        this.dataObject.inspQty = selectedSerialNumbers.length;
        if (this.dataObject.inspQty > 0) {
            this.disableStartingSN = true;
        }
        this.dataObject.selectedSerials = [];
        for (let i = 0; i < selectedSerialNumbers.length; i++) {
            this.dataObject.selectedSerials.push(selectedSerialNumbers[i]);
        }

        this.setRetestReinspect(this.dataObject.selectedSerials);
        hideModal('#serialCompletionModal');
    }

    sortSerialNum(snOpList: WorkOrderSnOperationsDTO[]): WorkOrderSnOperationsDTO[] {
        snOpList.sort( (a, b) => {
            if (a.serialNum < b.serialNum) {
                return -1;
            }
            if (a.serialNum > b.serialNum) {
                return 1;
            }
        });
        return snOpList;
    }

    shopData(): void {
        if (this.dataObject?.workOrder && this.isQueryParamsChanged) {
            let params: SFEToolUsageRequestDTO = {
                "operationCode": this.dataObject.operationCode,
                "stepOrder":     this.dataObject.stepOrder,
                "stepOrderSub":  this.dataObject.stepOrderSub,
                "partNumber":    this.dataObject.partNumber,
                "workOrder":     this.dataObject.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.testInspectCreateService.getShopRecordToolsData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#warningMess");
                    } else {
                        showModal("#shopDataModal");
                        if (data.sfeToolUsage) {
                            this.shopToolsGridData = data.sfeToolUsage;
                            this.isQueryParamsChanged = false;
                        } else {
                            this.shopToolsGridData = [];
                        }
                        this.shopToolsAdded = [];
                        this.shopToolsDeleted = [];
                        this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    }
                });
        } else {
            showModal("#shopDataModal");
        }
    }

    getShopToolsGridConfig(): TipGridConfig<SFEToolUsageDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.shopToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.testInspectCreateService.getShopDataCollectionGridColumns(this.lang());
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    navigateToCreateNC(ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState) {
        let params = { "ncCreateObj": ncCreateObj, "nonconformanceListDto": nonconformanceListDto, "ncSerial": ncSerial, "ipStateData": ipStateData, fromState };

        // Store params in sessionStorage to preserve data during navigation
        sessionStorage.setItem('ncCreateParams', JSON.stringify(params));

        //save current state
        this.saveCurrentState();
        this.navigate(['/app/testinspect/testinspectnccreate'], { "data": params });
    }

    saveCurrentState(): void {
        let dataObj = lodash.cloneDeep(this.dataObject);
        let param = {
            "componentDetails": this.componentDetails,
            "dataObject":       dataObj
        };
        this.domain.currentTestInspection = param;
        this.domain.operation = this.operation;
        this.domain.isMultiple = this.isMultiple;
        this.domain.workOrder = this.workOrder;
    }

    doCreateNC() {
        let traceableElements = [];
        if (this.isSerialized) {
            // Check if selectedSerials is properly populated
            if (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length === 0) {
                this.showOkWarningMessageForTestInspCret(this.vari[0].NC_ENTER_SERIAL_NUMBERS);
                return;
            }

            this.dataObject.selectedSerials.forEach(serial => {
                // Extract serial number string from object or use as-is if already string
                const serialNumber = typeof serial === 'string' ? serial : (serial.serialNumber || serial.serialNum || serial);

                traceableElements.push({
                    "businessUnit":      this.userData.businessUnit,
                    "transactSn":        0,
                    "serialNumber":      serialNumber,
                    "dateCode":          null,
                    "heatCode":          null,
                    "lotCode":           null,
                    "traceCode":         null,
                    "quantity":          1,
                    "modLinkTransactSn": 0,
                    "modLinkFrom":       "SN"
                });
            });
        }

        let defects = [];
        if (this.isMultiple) {
            this.dataObject.component.forEach(row => {
                // Extract serial numbers as strings
                let serialNumbers = this.dataObject.selectedSerials ? this.dataObject.selectedSerials.map(s =>
                    typeof s === 'string' ? s : (s.serialNumber || s.serialNum || s)
                ) : [];

                let param = {
                    "serials":                  serialNumbers,
                    "defectCode":               row.defectCode,
                    "defectQty":                row.defectQty,
                    "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                    "resultRemarks":            this.dataObject.resultRemarks,
                    "loginId":                  this.angularDataService.getUser().getLoginId(),
                    "partNumber":               row.partNumber,
                    "serialNumber":             row.serialNumber,
                    "refDesignator":            row.refDesignator,
                    "supplier":                 null,
                    "siteCode":                 null,
                    "isNcRequired":             row.isNcRequired
                };
                defects.push(this.createNCDefectRecord(param));
            });
        } else {
            // Extract serial numbers as strings
            let serialNumbers = this.dataObject.selectedSerials ? this.dataObject.selectedSerials.map(s =>
                typeof s === 'string' ? s : (s.serialNumber || s.serialNum || s)
            ) : [];

            let param = {
                "serials":                  serialNumbers,
                "defectCode":               this.dataObject.selectedDefectCode.defectCode,
                "defectQty":                this.dataObject.defectQty,
                "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                "resultRemarks":            this.dataObject.resultRemarks,
                "loginId":                  this.angularDataService.getUser().getLoginId(),
                "partNumber":               this.componentDetails.partNumber,
                "serialNumber":             this.componentDetails.serialNumber,
                "refDesignator":            this.componentDetails.refDesignator,
                "supplier":                 this.componentDetails.supplier,
                "siteCode":                 this.componentDetails.siteCode
            };
            defects.push(this.createNCDefectRecord(param));
        }

        let nonconformanceListDto = {
            "modLinkSn":         null,
            "modLinkFrom":       "SN",
            "isSerialized":      this.isSerialized,
            "lotQty":            this.workOrder.orderQty,
            "ncQtyNc":           this.dataObject.isSerialOnly ? this.dataObject.selectedSerials.length : this.dataObject.defectQty,
            "ncQtyInsp":         this.dataObject.inspQty,
            "traceableElements": traceableElements,
            "defects":           defects,
            "partNumber":        this.dataObject.partNumber,
            "workOrder":         this.dataObject.workOrder,
            "operationCode":     this.dataObject.operationCode,
            "stepOrder":         this.dataObject.stepOrder,
            "subStepOrder":      this.dataObject.stepOrderSub,
            "lineNumber":        0,
            "releaseNumber":     0
        };

        setTimeout(() => {
            this.navigateToCreateNC(null, nonconformanceListDto, null, null, '/app/testinspect/testinspectcreate');
            this.skipRetestValidation = false;
        }, 250);
    }

    createNCDefectRecord(params): any {
        return {
            "critCode":        null,
            "critSN":          null,
            "critType":        null,
            "defectCode":      params.defectCode,
            "failQty":         params.defectQty,
            "instructions":    params.snSpecialInstructionText,
            "defectLocation":  "",
            "remarks":         params.resultRemarks,
            "measurementText": "",
            "loginId":         params.loginId,
            "modLinkFrom":     "SN",
            "modLinkSn":       0,
            "serials":         params.serials,
            "componentPart":   params.partNumber,
            "componentSerial": params.serialNumber,
            "refDesignator":   params.refDesignator,
            "supplier":        params.supplier,
            "siteCode":        params.siteCode
        };
    }

    createNC(): void {
        let params: TestInspectValidationRequestDTO = this.setBaseParams();

        this.testInspectCreateService.validateTestInspect(params).subscribe(validRtn => {
            if (validRtn.askToContinue) {
                this.warningMessage = this.getVariMessage(validRtn.message) + "\rDo you wish to continue?";
                if (validRtn.validated) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.doCreateNC.bind(this));
                } else if (validRtn.message == "RETEST_INSPECTION_WARNING") {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.allowRetestInspToCreateNC.bind(this));
                }
            } else if (!validRtn.validated) {
                this.warningMessage = validRtn.message;
                if  (validRtn.failedFields?.length > 0) {
                    let stringOfFailedFields = this.getVariMessage(validRtn.failedFields[0]);
                    for (let i = 1; i < validRtn.failedFields.length; i++) {
                        stringOfFailedFields += ", " + this.getVariMessage(validRtn.failedFields[i]);
                    }
                    this.warningMessage = this.getVariMessage(this.warningMessage).replace("%1%", stringOfFailedFields);
                }
                if (validRtn.message.includes("YES_NO")) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, this.doCreateNC.bind(this));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage);
                }
            } else if (validRtn.message && validRtn.messageType == 'ERROR') {
                this.showOkWarningMessageForTestInspCret(validRtn.message);
            } else {
                this.doCreateNC();
            }
        });
    }

    allowRetestInspToCreateNC(): void {
        this.skipRetestValidation = true;
        this.createNC();
    }

    showYesNoWarningMessageForTestInspCret(message: string, onYesClick: Function, onNoClick?: Function): void {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.YESNO).then( res => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                if(onYesClick) {
                    onYesClick();
                }
            } else {
                if(onNoClick) {
                    onNoClick();
                }
                if (this.isToolsValidationFail) {
                    showModal("#shopDataModal");
                    this.isToolsValidationFail = false;
                }
            }
        })
    }

    getGridConfiguration(): TipGridConfig<any> {
        $log.info('getGridConfiguration');
        let data = this.dataObject;

        let gridConfig = GridComponent.getGridDefaultConfig(this.multiDefectGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.testInspectCreateService.getMultDefectColumns(this.lang(), data);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnResizing = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.rowAlternationEnabled = true;
        gridConfig.editing = {
            "mode":                  'batch',
            'allowUpdating':        this.multiDefectGridCanEdit,
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.onCellPrepared = (e) => {
            this.cellPrepared(e);
            if (e.column.dataField == 'partNumber' && e.data) {
                this.selectedRowPartNumber = e.data.partNumber;
                if (this.selectedRowPartNumber !== this.lastPartNumber) {
                    this.validatePartNumber(e);
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            this.editorPreparing(e);
        };

        gridConfig.height = 250;
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart');
            if (e.key) {
                this.multiDefectDataGrid.getGridInstance().selectRows(e.key, false);
            }
        };

        return gridConfig;
    }

    cellPrepared(e) {
        $(e.cellElement).on("mousemove",() => {
            if (e.rowType == 'data' && e.column.dataField == 'defectCode') {
                let found = false;
                let tooltip = "";
                // first Item in the list is an empty object.
                for (let i = 1; i < e.column.lookup.dataSource.length && !found; i++) {
                    found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                    if (found) {
                        tooltip = e.column.lookup.dataSource[i].defLongDesc;
                    }
                }
                if (found) {
                    e.cellElement.setAttribute('title', tooltip);
                }
            }
        });
    }

    editorPreparing(e) {
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                $('<div>')
                    .appendTo(itemElement)
                    .text(itemData.defectCode)
                    .attr('title', itemData.defLongDesc);
            };
        }

        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            //e.editorElement.dxSelectBox('instance').option('onValueChanged', (evt) => {
                e.editorOptions.onValueChanged = (args) => {
                this.gridRef = e;
                this.confirmDefectInGrid(e, args);
            };
        }

        if (e.parentType == 'dataRow' && e.dataField == 'partNumber' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorOptions.onValueChanged = (args) => {
                let key = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
                key[0].partNumber = args.value;
                if ((!e.row.data.refDesignator) && (args.value)) {
                    this.setGridRefDesFromBOM(e);
                }
            };
        }
        // if user enters a refDesignator and leaves the part number field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'refDesignator' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorOptions.onValueChanged = (args) => {
                let key = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
                key[0].refDesignator = args.value;
                if ((!e.row.data.partNumber) && (args.value)) {
                    this.setGridPartFromBOM(e);
                }
            };
        }
        if (e.parentType == 'dataRow' && e.dataField == 'supplier') {
            e.editorOptions.onValueChanged = (args) => {
                let key = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
                key[0].supplier = args.value;
            };
        }
    }

    setGridPartFromBOM(e): void {
        if (e.row.data.refDesignator) {
            let qryParams: ComponentPartFromBOMRequestDTO = {
                "serialnum":     this.dataObject.selectedSerials.length === 0 ? '' : this.dataObject.selectedSerials[0],
                "partNumber":    this.dataObject.partNumber,
                "partRev":       '',
                "businessUnit":  this.angularDataService.getUser().getUserData().businessUnit,
                "refDesignator": e.row.data.refDesignator ? e.row.data.refDesignator.toUpperCase() : ""
            };
            this.testInspectCreateService.getComponentPartFromBOM(qryParams).subscribe(data => {
                if (data && data.componentParts && data.componentParts.length != 0) {
                    if (data.componentParts.length == 1) {
                        let keys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
                        if (keys[0]) {
                            keys[0].partNumber = data.componentParts[0].partNumber;
                        }
                    } else {
                        this.fromGridPartRev = 'true';
                        this.initializePartRevision();
                        this.BOMPartRevList = data.componentParts;
                        this.tiBOMPartRevGrid.getGridInstance().option('dataSource', this.BOMPartRevList);
                        showModal("#tiBomPartRevision");
                    }
                }
            });
        }
    }

    setGridRefDesFromBOM(e): void {
        let qryParams: ComponentRefDesFromBOMRequestDTO = {
            "partNumber":   this.dataObject.partNumber,
            "component":    e.row.data.partNumber ? e.row.data.partNumber.toUpperCase() : "",
            "businessUnit": this.angularDataService.getUser().getUserData().businessUnit
        };
        this.fromGridRefDes = 'true';
        this.testInspectCreateService.getComponentRefDesFromBOM(qryParams).subscribe(data => {
            if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                if (data.snRefDesignators.length == 1) {
                    this.setGridRefDesignator(qryParams.component);
                } else {
                    this.initializeRefDesModal(qryParams.component);
                    this.BOMRefDesList = data.snRefDesignators;
                    this.refDesGrid().option('dataSource', this.BOMRefDesList);
                    showModal("#tiBomRefDes");
                }
            }
        });
    }

    initializePartRevision(): void {
        this.BOMPartRevList = [];
        this.tiPartRevSelected = 'false';
    }

    newCopiedItem(toCopy): void {
        this.uniqueId += 1;
        let newCopy = lodash.cloneDeep(toCopy);
        newCopy.uniqueId = this.uniqueId;
        return newCopy;
    }

    addRowToGrid(item): void {
        let defectCodeList = this.dataObject.component;
        defectCodeList.push(item);
        this.dataObject.component = lodash.cloneDeep(defectCodeList);
        if (item) {
            if (item.ncRequired == true) {
                this.multiDefectDataGrid.getGridInstance().columnOption("isNcRequired", "allowEditing", false);
            } else {
                this.multiDefectDataGrid.getGridInstance().columnOption("isNcRequired", "allowEditing", true);
            }
        }
        this.multiDefectDataGrid.getGridInstance().clearSelection();
        let pageNum = Math.ceil(this.dataObject.component.length / this.multiDefectDataGrid.getGridInstance().pageSize()) - 1;
        this.multiDefectDataGrid.getGridInstance().pageIndex(pageNum);
        this.multiDefectDataGrid.getGridInstance().selectRows(this.multiDefectDataGrid.getGridInstance().keyOf(item), false);
    }

    clickDefectPlus(defectCode: string): void {
        //this.saveGridRowChanges();
        let newDefObj: any = this.newCopiedItem(this.componentItem);
        newDefObj.defectCode = defectCode;
        this.setDefectGridRow(newDefObj, defectCode);
        this.addRowToGrid(newDefObj);
    }

    validatePartNumber(e?: CellPreparedEvent<any, any>): Promise<any> {
        if ((this.dataObject.snSetup.componentValidate === 'L' || this.dataObject.snSetup.componentValidate === 'V' || this.dataObject.snSetup.componentValidate === 'N') && (this.componentDetails.partNumber || this.selectedRowPartNumber)) {
            let qryParams: ValidatePNReqestDTO = {
                "partNumber": this.componentDetails.partNumber ? this.componentDetails.partNumber : this.selectedRowPartNumber
            };
            this.lastPartNumber = qryParams.partNumber;
            return firstValueFrom(this.testInspectCreateService.checkPartNumber(qryParams)).then(data => {
                if (data.message) {
                    this.validationWarningMessage = this.getVariMessage(data.message);
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('partNumber');
                    });
                } else if (!data.isValid && (this.dataObject.snSetup.componentValidate == 'V' || this.dataObject.snSetup.componentValidate == 'N')) {
                    this.validationWarningMessage = this.lang().ENTER_VALID_PART_NUMBER;
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('partNumber');
                    });
                } else if (!data.isValid && this.dataObject.snSetup.componentValidate == 'L') {
                    this.gridInstanceTemp = e;
                    this.validationWarningMessage = this.lang().YES_NO_PART_NUMBER;
                    showModal('#validationWarningMessYesNo');
                    this.partNumberField = true;
                }
            });
        }
    }

    clickDefectMinus(): void {
        $log.info("clickDefectMinus");

        let keys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
        if (keys[0]) {
            this.multiDefectDataGrid.getGridInstance().deleteRow(this.multiDefectDataGrid.getGridInstance().getRowIndexByKey(keys[0]));
        }
        this.multiDefectDataGrid.getGridInstance().saveEditData();
    }

    createNCButtonClick(): void {
        $log.info("createNCButtonClick");

        // VALIDATION: Check if serial numbers are selected for serialized inspections
        if (this.isSerialized) {
            if (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length === 0) {
                this.showOkWarningMessageForTestInspCret(this.vari[0].NC_ENTER_SERIAL_NUMBERS_BEFORE_CREATE);
                return;
            }
        }

        // VALIDATION: Check if defect code is selected
        if (!this.isMultiple) {
            if (!this.dataObject.selectedDefectCode ||
                !this.dataObject.selectedDefectCode.defectCode ||
                this.dataObject.selectedDefectCode.defectCode === '0') {
                this.showOkWarningMessageForTestInspCret(this.vari[0].NC_SELECT_VALID_DEFECT_CODE);
                return;
            }
        } else {
            // For multiple defects, check if component array has valid defects
            if (!this.dataObject.component || this.dataObject.component.length === 0) {
                this.showOkWarningMessageForTestInspCret(this.vari[0].NC_ADD_AT_LEAST_ONE_DEFECT);
                return;
            }

            // Check if all rows have valid defect codes
            let hasInvalidDefect = this.dataObject.component.some(row =>
                !row.defectCode || row.defectCode === '0' || row.defectCode === ''
            );
            if (hasInvalidDefect) {
                this.showOkWarningMessageForTestInspCret(this.vari[0].NC_SELECT_VALID_DEFECT_CODES_FOR_ALL_ROWS);
                return;
            }
        }

        // VALIDATION: Check defect quantity for non-serialized
        if (!this.isSerialized && (!this.dataObject.defectQty || this.dataObject.defectQty <= 0)) {
            this.showOkWarningMessageForTestInspCret(this.vari[0].NC_ENTER_VALID_DEFECT_QUANTITY);
            return;
        }

        if (this.isMultiple) {
            this.multiDefectDataGrid.getGridInstance().saveEditData();
        }
        this.createNC();
    }

    saveResultAttachments(attachmentGrp: number): void {
        $log.info('saveResultAttachments');
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }

    addTool(): void { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry(): void {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.dataObject.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            this.doFocus('txtToolNumber');
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                let str = this.getVariMessage(validation.message);
                this.warningMessage = str.replace("%1%", this.lang().TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage, () => this.saveToolNumEntered(this.toolNumEntry));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry);
            }
        });
    }

    validateToolNumber(toolNum: string, toolUsage: SFEToolUsageDTO[], gageValidate: string): Promise<ValidateToolNumberPromiseType> {
        return new Promise(resolve => {
            let validation: ValidateToolNumberPromiseType = {};
            const dupExits = toolUsage.some(row => {
                return (row.toolNum === toolNum);
            });

            if (dupExits) {
                validation.validated = false;
                validation.message = "The Asset Number " + toolNum + " has already been entered.";
                validation.askToContinue = false;
                validation.toolNumDesc = "";
                resolve(validation);
            } else {
                this.doToolValidation(toolNum, gageValidate).then(result => {
                    resolve(result);
                });
            }
        });
    }

    doToolValidation(toolNum: string, gageValidate: string): Promise<ValidateToolNumberPromiseType> {
        //call server to validate tool and skill.
        return firstValueFrom(this.testInspectCreateService.validateToolNumber(toolNum, gageValidate)).then(result => {
            return { "validated": result.validated, "message": result.message, "askToContinue": result.askToContinue, "toolNumDesc": result.toolNumDesc };
        });
    }

    saveToolNumEntered(toolNumEntry: any) {
        //add tool to grid.
        let newTool: SFEToolUsageDTO = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        null,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.dataObject.partNumber,
            "workOrder":       this.dataObject.workOrder,
            "operation":       this.dataObject.operationCode,
            "stepOrder":       this.dataObject.stepOrder,
            "stepOrderSub":    this.dataObject.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        const assetIndex = this.shopToolsDeleted.findIndex((assetItem) => assetItem.toolNum === newTool.toolNum);
        if (assetIndex == -1) {
            this.shopToolsAdded.push(newTool);
        }
        this.shopToolsGridData.push(newTool);
        this.toolNumEntry.toolBeingValidated = false;
        this.doFocus('txtToolNumber');
        this.toolNumEntry.toolNum = "";     //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    deleteTool(): void {
        let dataGrid = this.shopToolsDataGrid.getGridInstance();
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum);
        }
    }

    deleteToolData(toolNum: string) {
        let index: number = -1;
        for (let i = 0; (i < this.shopToolsGridData.length) && (index == -1); i++) {
            if (this.shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            const deletedAsset: SFEToolUsageDTO[] = this.shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
            const assetIndex = this.shopToolsAdded.findIndex((assetItem) => assetItem.toolNum === deletedAsset[0].toolNum);
            if (assetIndex !== -1) {
                this.shopToolsAdded.splice(assetIndex, 1);
            } else {
                this.shopToolsDeleted.push(deletedAsset[0]);
            }
        }
    }

    deleteToolList(): void {
        const deleteAssets: SFEToolUsageDTO[] = this.shopToolsDeleted.filter((deleteAsset) =>
            !this.shopToolsGridData.some((asset) => asset.toolNum === deleteAsset.toolNum)
        );
        const params: SnToolUsageListDTO = {
            "snToolUsageList": deleteAssets
        };
        this.testInspectCreateService.snDeleteToolList(params).subscribe((data) => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#warningMess");
            }
        });
    }

    showStandardText() {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        this.standardTextGridData = this.dataObject.standardRemarksList;
        showModal('#standardTextSelect');
    }

    geStandardTextGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardTextGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.testInspectCreateService.getStandardRemarkColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardRemarkMemo(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardRemarkMemo(selectedRowData: any): void {
        this.testInspectCreateService.getStandardRemarkMemo(selectedRowData)
            .subscribe(data => {
                this.standardRemarkModalValue = (data.text || '');
            });
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
    }

    appendStandardRemarkModalValue(): void {
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
        if (this.standardRemarkAttachSettings.attachmentGrp || this.standardTextAttachTemplate) {
            this.testInspectCreateService.appendStandardRemarkModalValue(this.standardRemarkAttachSettings,
                this.resultAttachSettings, this.standardTextAttachTemplate);
        }
    }

    copyDefectButtonClick(): void {
        $log.info("copyDefectButtonClick");
        let keys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
        if(keys.length === 0) {
            return ;
        }
        if(this.dataObject.snSetup.reqCnfmDfctInfo == "T") {
            this.copyNewDefCode = true;
            this.selectedDefectOnModal = this.getDefectCodeObject(keys[0].defectCode);
            showModal("#defectCofirmationModal");
        } else {
            this.addCopiedDefectCodeObj(keys[0].defectCode);

        }
    }

    addCopiedDefectCodeObj(defectCode: string) {
        let keys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
        this.saveGridRowChanges();
        if (keys[0]) {
            let copiedDefObj: any = this.newCopiedItem(keys[0])
            copiedDefObj.defectCode = defectCode;
            this.setDefectGridRow(copiedDefObj, defectCode);
            this.addRowToGrid(copiedDefObj);
        }

    }

    saveGridRowChanges(): void {
        //First save puts the data into the grid object 2nd save happens after any case changes are made.
        this.multiDefectDataGrid.getGridInstance().saveEditData();//! TODO Migrate Latter
        let keys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys();
        if (keys[0]) {
            this.defectToCase(keys[0]);
            this.multiDefectDataGrid.getGridInstance().saveEditData();//! TODO Migrate Latter
        }
    }

    defectToCase(item: any) {
        if (item.refDesignator) {
            item.refDesignator = item.refDesignator.toUpperCase();
        }
        if (item.partNumber) {
            item.partNumber = item.partNumber.toUpperCase();
        }
        if (item.serialNumber) {
            item.serialNumber = item.serialNumber.toUpperCase();
        }
        if (item.lotCode) {
            item.lotCode = item.lotCode.toUpperCase();
        }
        if (item.heatCode) {
            item.heatCode = item.heatCode.toUpperCase();
        }
        if (item.dateCode) {
            item.dateCode = item.dateCode.toUpperCase();
        }
        if (item.supplier) {
            item.supplier = item.supplier.toUpperCase();
        }
        if (item.traceCode) {
            item.traceCode = item.traceCode.toUpperCase();
        }
        if (item.siteCode) {
            item.siteCode = item.siteCode.toUpperCase();
        }
        if (item.operatorResponsible) {
            item.operatorResponsible = item.operatorResponsible.toLowerCase();
        }
    }

    manageAssignedUnassignedSerials(arrayFrom: string[], arrayTo: string[], selectedOpts: JQuery<HTMLOptionElement>): void {
        if (selectedOpts) {
            for (const opt of selectedOpts) {
                let elementIndex = arrayFrom.indexOf(opt.value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
            this.dataObject.inspQty = this.assignedSerialNumbers.length;
            if (this.assignedSerialNumbers.length == 0) {
                this.disOkButton = true;
            } else {
                this.disOkButton = false;
            }
        }
    }

    snCompletionRight(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snCompletionRightAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerial option:enabled');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snCompletionLeft(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    inputSerial(): void {
        let found: boolean = false;
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerial option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                this.manageAssignedUnassignedSerialsInput(this.assignedSerialNumbers, this.serialNumbers, selectedOpts[i]);
                $('#inputAssignedSerial').val("");
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerial option');
            // console.log($('#inputAssignedSerial').val());
            for (let i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    this.manageAssignedUnassignedSerialsInput(this.serialNumbers, this.assignedSerialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
    }

    manageAssignedUnassignedSerialsInput(arrayFrom: string[], arrayTo: string[], selectedOpts: HTMLOptionElement): void {
        if (selectedOpts) {
            let elementIndex: number = arrayFrom.indexOf(selectedOpts.value);
            if (elementIndex > -1) {
                arrayTo.push(arrayFrom[elementIndex]);
                arrayFrom.splice(elementIndex, 1);
            }
        }
    }

    defaultWarningOkEvent(): void { }

    warningMessOkClick(): void {
        this.warningMessOkEvent(this.toolNumEntry, this.shopToolsGridData);
        this.warningMessOkEvent = this.defaultWarningOkEvent;
    }

    warningMessageYesClick(): void {
        this.validRtn.askToContinue = true;
        this.warningMessOkClick();
    }

    warningMessNoClick(): void {
        if (this.isToolsValidationFail) {
            showModal("#shopDataModal");
        }
    }

    updateDataGripdDefectCodeDropDown(): void {
        let dataGrid = this.multiDefectDataGrid.getGridInstance();
        let dataSource = dataGrid.getDataSource() ? dataGrid.getDataSource().items() : [];
        dataGrid.beginUpdate();
        dataGrid.columnOption('defectCode', 'lookup.dataSource', this.dataObject.defectCodeList);
        dataGrid.option('dataSource', []);
        dataGrid.option('dataSource', dataSource);
        dataGrid.endUpdate();
    }

    updatePartNumber(partNumber: string): void {
        this.componentDetails.partNumber = partNumber;
    }

    updateSerialNumber(serialNumber: string): void {
        this.componentDetails.serialNumber = serialNumber;
    }

    openDateCodeEntry(): void {
        this.currentDateCodeEntry = lodash.cloneDeep(this.dateCodeEntry);
    }

    saveDateCodeEntry(): void {
        if (this.currentDateCodeEntry.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.currentDateCodeEntry.partNumber);
        }
        this.dateCodeEntry = lodash.cloneDeep(this.currentDateCodeEntry);
    }

    resetDateCodeEntry(): void {
        this.currentDateCodeEntry = lodash.cloneDeep(this.dateCodeEntry);
    }

    loginIdFieldChange(): void {
        if (this.dataObject.loginId === "") {
            this.dataObject.password = "";
        }
        if (this.dataObject.loginId !== this.userData.loginId) {
            this.readOnlyPasswordField = false;
        } else {
            this.readOnlyPasswordField = true;
        }
    }

    validateLoginPwd(): void {
        this.warningMessage = "";
        if (this.dataObject.loginId && this.dataObject.password) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.dataObject.loginId,
                "password": this.dataObject.password
            };
            this.testInspectCreateService.supervisorAuthenticate(params).subscribe(data => {
                if (data.message == "INVALID_LOGIN_PASS") {
                    this.warningMessage = this.lang().INVALID_LOGIN_PASS;
                } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.warningMessage = this.lang().CONTACT_SYSTEM_ADMIN;
                } else if (data.message) {
                    this.warningMessage = data.message;
                } else {
                    this.readOnlyPasswordField = true;
                }
            });
        } else {
            if (!this.readOnlyPasswordField) {
                this.warningMessage = this.lang().INVALID_LOGIN_PASS;
            }
        }
        if(this.warningMessage) {
            this.showOkWarningMessageForTestInspCret(this.warningMessage);
        }
    }

    partNumberExit(): void {
        $log.info("partNumberExit");
        if (this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0 && this.componentDetails.partNumber !== this.lastPartNumber) {
            this.validatePartNumber();
            this.lastPartNumber = this.componentDetails.partNumber;
            this.setComponentRefDesFromBOM();
        }
    }

    setComponentRefDesFromBOM(): Promise<any> {
        if ((this.componentDetails.partNumber)
            && (!this.componentDetails.refDesignator)
            && (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams: ComponentRefDesFromBOMRequestDTO = {
                "partNumber":   this.componentDetails.partNumber,
                "component":    this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "",
                "businessUnit": this.angularDataService.getUser().getUserData().businessUnit
            };
            this.fromGridRefDes = 'false';
            return firstValueFrom(this.testInspectCreateService.getComponentRefDesFromBOM(qryParams)).then(data => {
                if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                    if (data.snRefDesignators.length == 1) {
                        this.componentDetails.refDesignator = data.snRefDesignators[0].llRefDesignator;
                    } else {
                        this.initializeRefDesModal(this.componentDetails.partNumber);
                        this.BOMRefDesList = data.snRefDesignators;
                        this.refDesGrid().option('dataSource', this.BOMRefDesList);
                        showModal("#tiBomRefDes");
                    }
                }
            });
        }
    }

    refDesGrid() {
        return this.tiBOMGrid.getGridInstance();
    }

    initializeRefDesModal(partNumber: string): void {
        this.BOMRefDesList = [];
        this.tiRefDesRowSelected = 'false';
        this.BOMPartNumber = partNumber;
    }

    componentRefDesModalSubmit() {
        $log.info("componentRefDesModalSubmit");
        let keys = this.refDesGrid().getSelectedRowKeys();
        if (keys[0]) {
            let selectedRow = this.refDesGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.refDesignator = this.refDesGrid().cellValue(selectedRow, 'llRefDesignator');
        }
        hideModal("#tiBomRefDes");
    }

    gridRefDesModalSubmit(): void {
        $log.info("gridRefDesModalSubmit");
        hideModal("#tiBomRefDes");
        let keys = this.refDesGrid().getSelectedRowKeys(); // selected keys from modal grid
        if (keys[0]) {
            this.setGridRefDesignator(keys[0].llRefDesignator);
        }
    }

    setGridRefDesignator(refDes: any): void {
        let gridKeys = this.multiDefectDataGrid.getGridInstance().getSelectedRowKeys(); // selected keys from primary grid
        if (refDes && gridKeys[0]) {
            gridKeys[0].refDesignator = refDes;
        }
    }

    clickCancelBOMRef(): void {
        $log.info("clickCancelBOMRef");
        hideModal("#tiBomRefDes");
    }

    clearPopups(): void {
        if (this.dataObject.operationCustomPopup && this.dataObject.operationCustomPopup.numericFields) {
            this.dataObject.operationCustomPopup.numericFields.forEach(function (item) {
                item.value = null;
            });
        }
        if (this.dataObject.operationCustomPopup && this.dataObject.operationCustomPopup.textFields) {
            this.dataObject.operationCustomPopup.textFields.forEach(function (item) {
                item.value = null;
            });
        }
        this.dataObject.tIPopup = {
            "chamber": null,
            "station": null,
            "temp":    null,
            "testSet": null,
            "channel": null,
            "voltage": null,
            "system":  null,
            "cycle":   null,
            "vib":     null,
            "notes":   null
        };
    }

    setRetestReinspect(serials: any): void {
        if (this.dataObject.snSetup) {
            this.testInspectCreateService.setRetestReinspect(serials, this.dataObject.snSetup.setRetstReinspct, this.dataObject).then(result => {
                this.dataObject.isRetest = result;
            });
        } else {
            this.dataObject.isRetest = false;
        }
    }

    getWorkOrder(): void {
        if ((this.dataObject.startingSerial && this.dataObject.snSetup.snUniqueOrSnPn == 'S') || (this.dataObject.startingSerial && this.dataObject.partNumber)) {
            let params: TestInspectSerialRequestDTO = {
                'serialNumber': this.dataObject.startingSerial,
                'partNumber':   this.dataObject.partNumber,
                'businessUnit': this.userData.businessUnit
            };
            this.testInspectCreateService.getTestInspectSerialAssign(params)
                .subscribe(results => {
                    let data = results;
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal('#warningMess');
                    } else if (!data.gSerialAssign || !data.gWorkOrders) {
                        this.validationWarningMessage = "No valid Work Order found for matching Serial Number and Part Number";
                        showModal("#validationWarningMess");
                    } else {
                        this.workOrder = data.gWorkOrders;
                        this.dataObject.workOrder = data.gWorkOrders.workOrder;
                        this.dataObject.partNumber = data.gWorkOrders.partNumber;
                        this.getSelectedSerials();
                        if (!this.dataObject.isSerialOnly) {
                            this.openWorkOrderOperationStepFindForm();
                        }
                    }
                });
        }
    }

    openOperationFindForm(): void {
        if (this.dataObject.workOrder) {
            this.openWorkOrderOperationStepFindForm();
        } else {
            this.openOperationCodeFindForm();
        }
    }

    openOperationCodeFindForm (): void {
        this.operationFindFormParams = {
            appliesTo: ["APPLIES_TO_ROUTING"],
        };

        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind(selectRows: OperationFindFormEvent): void {
        if (selectRows?.length > 0) {
            if (selectRows[0].appliesToRouting == 'T') {
                this.dataObject.operationCode = selectRows[0].operationCode;
                this.getDefectCodeList();
                this.getSelectedSerials();
                this.queryParamsChanged();
                if (selectRows[0].operationCode != this.operation?.operationCode && selectRows[0].attachmentGrpTemplate) {
                    this.copyAttachmentsFromOperation(selectRows[0].businessUnit, selectRows[0].attachmentGrpTemplate);
                }
                this.operation = selectRows[0];
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    async copyAttachmentsFromOperation(businessUnit: string, attachmentGrpTemplate: number): Promise<void> {
        const copyAttachmentsDTO: AttachmentCopyRequestDTO = {
            copyFromAttachmentDTO: {
                moduleType:            'G',
                rStatus:               'A',
                businessUnit:          businessUnit,
                attachmentGrpTemplate: attachmentGrpTemplate
            },
            copyToAttachmentDTO:   {
                moduleType:    'SN',
                businessUnit:  this.userData.businessUnit,
                attachmentGrp: this.dataObject.resultAttachmentGrp
            }
        };
        this.angularDataService.copyAttachments(copyAttachmentsDTO).subscribe(attachGrp => {
            this.saveResultAttachments(attachGrp);
        })
    }

    openWorkOrderOperationStepFindForm(): void {
        if (this.dataObject.workOrder) {
            this.lookUpParams = {
                'workOrder': this.dataObject.workOrder
            };
            this.workOrderOperationStepFind.loadComponent().then(element => {
                element.showFindForm(this.lookUpParams);
            });
        }
    }

    workOrderOperationStepsGridClickOK(selectedData): void {
        if (selectedData && selectedData.length > 0) {
            let params: OperationCodeRequestDTO = {
                "operation":    selectedData[0].operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.testInspectCreateService.getOperation(params).subscribe(data => {
                if (data && !data.message) {
                    if (data.appliesToRouting == 'T') {
                        let selectedOperation = selectedData[0];
                        this.dataObject.operationCode = selectedOperation.operationCode;
                        this.dataObject.stepOrder = selectedOperation.stepOrder;
                        this.dataObject.stepOrderSub = selectedOperation.stepOrderSub;
                        this.getDefectCodeList();
                        this.getSelectedSerials();
                        if (data.operationCode != this.operation?.operationCode && data.attachmentGrpTemplate) {
                            this.copyAttachmentsFromOperation(data.businessUnit, data.attachmentGrpTemplate);
                        }
                        this.operation = data;
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    operationCodeBlurred (): void {
        if (this.dataObject.operationCode) {
            let params: OperationCodeRequestDTO = {
                "operation":    this.dataObject.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.testInspectCreateService.getOperation(params).subscribe(data => {
                if (data && !data.message) {
                    if (data.appliesToRouting == 'T') {
                        this.getDefectCodeList();
                        this.getWoOpStep(false);
                        if (data.operationCode != this.operation?.operationCode && data.attachmentGrpTemplate) {
                            this.copyAttachmentsFromOperation(data.businessUnit, data.attachmentGrpTemplate);
                        }
                        this.operation = data;
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_SERIALIZED_TEST_INSPECTION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                            setTimeout(() => {
                                this.doFocus("operationCode");
                            }, 100);
                        });
                    }
                    this.getSelectedSerials();
                } else if (data && data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        setTimeout(() => {
                            this.doFocus("operationCode");
                        }, 100);
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('ENTER_VALID_OPERATION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        setTimeout(() => {
                            this.doFocus("operationCode");
                        }, 100);
                    });
                }
            });
        } else {
            this.isOperationFail = false;
            this.resetDefectCodeAndOperationCode();
        }
    }

    openPartFindForm(): void {
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData: PartNumberFindFormEvent ) {
        if (rowData && rowData[0] && rowData[0].partNumber &&  rowData[0].partNumber !== this.lastPartNumber) {
            this.dataObject.partNumber = rowData[0].partNumber;
            this.dataObject.itemMasterPartRev = rowData[0].partRevision;
            this.lastPartNumber = this.dataObject.partNumber;
            this.getWorkOrder();
            this.queryParamsChanged();
        }
    }

    getPartNumber(): void {
        if (this.dataObject.partNumber) {
            let params: FindPartNumberRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "altMfgPart":   null,
                "isTypeAhead":  false,
                "partNumber":   this.dataObject.partNumber
            };
            this.testInspectCreateService.getPartNumberList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.validationWarningMessage = data.message;
                        this.dataObject.partNumber = null;
                        showModal('#validationWarningMess');
                    } else {
                        this.partNumberList = data.gItemMasterList;
                        this.populatePartNumberFields();
                    }
                });
        }
    }

    validateWorkOrder(): void {
        if (this.dataObject.workOrder) {
            let params: SfeFindWorkOrderListRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.dataObject.workOrder
            };
            this.testInspectCreateService.findWorkOrderList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.validationWarningMessage =  this.getVariMessage(data.message);
                        this.dataObject.workOrder = null;
                        showModal('#validationWarningMess');
                    } else {
                        this.workOrderList = data.list;
                        this.populateWorkOrderFields();
                        this.getWoOpStep(false);
                    }
                });
        }
    }

    populateWorkOrderFields(): void {
        let workOrderRecord = this.workOrderList.find( record =>  record.workOrder === this.dataObject.workOrder);
        if (!workOrderRecord) {
            this.validationWarningMessage = this.lang().WORK_ORDER_NOT_FOUND;
            this.dataObject.workOrder = null;
            showModal('#validationWarningMess');
        } else {
            this.dataObject.workOrderpartRevision = workOrderRecord.partRevision;
            this.workOrder = workOrderRecord;
            this.dataObject.workOrder = workOrderRecord.workOrder;
            this.lastWorkOrder = this.dataObject.workOrder;
            this.dataObject.partNumber = workOrderRecord.partNumber;
            this.dataObject.itemMasterPartRev = workOrderRecord.partRevision;
            this.lastPartNumber = this.dataObject.partNumber;
            // this.openWorkOrderOperationStepFindForm();
            if(workOrderRecord.traceBySerialNumber == "T") {
                this.turnSerialNumberModeOn();
            } else {
                this.serialWorkOrderSelectionLock = true;
            }
        }
    }

    turnSerialNumberModeOn(): void {
        this.toggleSerialWorkOrder(true);
        this.serialWorkOrderSelectionLock = true;
    }

    validateInspQty(): void {
        if (this.workOrder && this.dataObject.inspQty > this.domain.stepQty) {
            this.warningMessage = this.lang().INSP_QTY_GREATER_THAN_WO_QTY;
            showModal('#warningMess');
            this.dataObject.inspQty = this.domain.stepQty;
        }
    }

    populatePartNumberFields(): void {
        let partNumberRecord = this.partNumberList.find(record => record.partNumber === this.dataObject.partNumber);
        if (!partNumberRecord) {
            this.validationWarningMessage = this.lang().RECORD_NOT_FOUND;
            this.dataObject.partNumber = null;
            showModal('#validationWarningMess');
        } else {
            this.dataObject.itemMasterPartRev = partNumberRecord.partRevision;
            this.getWorkOrder();
        }
    }

    openAssetNumberFindForm(): void {
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
        if (rows.selectedRows && rows.selectedRows.length > 0) {
            this.toolNumEntry.toolNum = rows.selectedRows[0].toolNum;
        }
    }

    openWorkCenterFindFormModal (): void {
        this.workCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent): void {
        if (selectedRows && selectedRows[0].workCenter) {
            this.dataObject.workCenter = selectedRows[0].workCenter;
        }
    }

    // openUidForm () {
    //     let dataGrid = getGridInstance(this.multiDefectGridContainer);
    //     let rows = dataGrid.getSelectedRowsData();
    //     for (let row of rows) {
    //         if (!row.serialNumber) {
    //             return;
    //         }
    //     }
    //     rows = rows.map(row => angular.copy(row));
    //     for (let row of rows) {
    //         row.partNumber = row.partNumber;
    //         row.serialNumber = row.serialNumber;
    //         row.dateUidConfirmed = row.dateConfirmed;
    //         row.whoUidConfirmed = row.whoConfirmed;
    //     }
    //     this.findFormLoaded.tipuidform = true;
    //     this.timeout(() => {
    //         openUidForm(this, rows, true, "RI", this.domain.modifiedRiIdentRec.riRecord.supplier, this.domain.modifiedRiIdentRec.riRecord.siteCode);
    //     }, 0);
    // }

    // uidFormGridClickOK () {
    // }

    // saveUidRow (row) {
    //     this.updateUidRows([ row ]);
    // }

    // updateUidRows (rows) {
    //     let serialMap = new Map();
    //     for (let row of this.dataObject.component) {
    //         serialMap.set(row.serialNumber, row);
    //     }
    //     for (let row of rows) {
    //         let rowPart = {
    //             "storedUid":       row.storedUid,
    //             "rawUid":          row.rawUid,
    //             "concatenatedUid": row.concatenatedUid,
    //             "uidConfirmed":    row.uidConfirmed,
    //             "whoConfirmed":    row.whoUidConfirmed,
    //             "dateConfirmed":   row.dateUidConfirmed
    //         };
    //         let foundRow = serialMap.get(row.serialNumber);
    //         if (foundRow) {
    //             angular.merge(foundRow, rowPart);
    //         }
    //     }
    // }

    clickSubmitSNBeforeValidation(): void {
        this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            this.clickSubmitSN();
        });
    }

    checkSerialsForNcHoldStatusWorkflow(): Promise<void> {
        return new Promise<void>(resolve => {
            let params: NcWorkflowHoldStatusRequestDTO = {
                "workOrder":     this.dataObject.workOrder,
                "operationCode": this.dataObject.operationCode,
                "stepOrder":     this.dataObject.stepOrder,
                "stepOrderSub":  this.dataObject.stepOrderSub,
                "serialList":    this.assignedSerialNumbers,
                "moduleType":    "TI",
                "businessUnit":  this.userData.businessUnit
            };
            return this.ncWorkFlowStatus.loadComponent().then(element => {
                return element.openNcWorkflowHoldStatusPrompt(params);
            });
        });
    }

    viewInfoDrilldown(fieldData: string, caption: string, type: number, fieldData2?: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDownComponent.loadComponent()
                .then(element => {
                    let params: InfoDrilldownRequestDTO = {
                        "drilldownValue":  fieldData,
                        "drilldownValue2": fieldData2,
                        "businessUnit":    this.userData.businessUnit,
                        "drilldownType":   type
                    };
                    element.showInfoDrilldown(caption, params);
                });
        }
    }

    openUidForm(): void {
        // Not Implemented. Added for Place holder.
    }

    getWoOpStep(getSerial?: boolean) {
        let params: GetGWorkOrderOperationStepsListRequestDTO = {
            "workOrder":     this.dataObject.workOrder,
            "operationCode": this.dataObject.operationCode,
            "stepOrder":     this.dataObject.stepOrder,
            "stepOrderSub":  this.dataObject.stepOrderSub,
            "businessUnit":  this.userData.businessUnit
        };
        return this.testInspectCreateService.getWorkOrderOperationStepsListFindForm(params).subscribe(data => {
            if (data) {
                this.setStepQty(data.stepQty);
                if(getSerial) {
                    this.getSelectedSerials();
                }
            }
        });
    }

    setStepQty(stepQty: number) {
        this.domain.stepQty = stepQty ? stepQty : this.workOrder ? this.workOrder.orderQty : null;
    }

    defectCodeChanged(value: string) {

        if(this.dataObject.snSetup.reqCnfmDfctInfo === "T") {
            this.preDefCode = this.dataObject.selectedDefectCode;
            this.selectedDefectOnModal = this.dataObject.defectCodeList.filter((obj: GDefectCodes) => obj.defectCode == value)[0];
            showModal("#defectCofirmationModal");
        } else {
            this.dataObject.selectedDefectCode = this.dataObject.defectCodeList.filter((obj: GDefectCodes) => obj.defectCode == value)[0];
            this.selectDefectCode();
        }
    }

    defectConfirmYes() {
        if(!this.isMultiple) {
            this.dataObject.selectedDefectCode = this.selectedDefectOnModal;
            this.selectDefectCode();
        } else {
            if(this.addNewDefCode) {
                this.clickDefectPlus(this.selectedDefectOnModal.defectCode);
                this.addNewDefCode = false;
            } else if(this.copyNewDefCode) {
                this.addCopiedDefectCodeObj(this.selectedDefectOnModal.defectCode);
                this.copyNewDefCode = false;
            } else {
               this.defectCodeRowValue = this.selectedDefectOnModal.defectCode;
               this.setDefectGridRow(this.defectCodeRowData, this.defectCodeRowValue);
            }

        }

        hideModal("#defectCofirmationModal");
    }

    defectConfirmNo() {
        if(!this.isMultiple) {
            this.dataObject.selectedDefectCode = this.preDefCode;
            this.defectCode = this.preDefCode.defectCode;
        } else {
            this.addNewDefCode = false;
            this.copyNewDefCode = false;
        }
    }

    confirmDefectInGrid(e: EditorPreparingEvent, args) {
        if(this.dataObject.snSetup.reqCnfmDfctInfo === "T") {
            this.defectCodeRowValue = args.value;
            this.defectCodeRowData = e.row.data;
            this.selectedDefectOnModal = this.getDefectCodeObject(args.value);
            showModal("#defectCofirmationModal");
        } else {
            this.setDefectGridRow(e.row.data, args.value);
        }

    }

    setDefectGridRow(key, defectCode: string) {
        for (const defect of this.dataObject.defectCodeList) {
            if (defect.defectCode === defectCode) {
                if (this.gridRef) {             //gridRef is the reference for the editorPreparing event that will be used when the defect code dropdown value changes.
                    this.gridRef.component.cellValue(this.gridRef.row.rowIndex, "failChainRequired", defect.forceFailChain === "T");
                    this.gridRef.component.cellValue(this.gridRef.row.rowIndex, "ncRequired", defect.forceNcCreation === "T");
                    this.gridRef.component.cellValue(this.gridRef.row.rowIndex, "defectCode", defectCode);
                    this.gridRef.component.cellValue(this.gridRef.row.rowIndex, "isNcRequired", defect.forceNcCreation === "T");
                    this.gridRef.component.saveEditData();
                } else {
                    key.failChainRequired = defect.forceFailChain === "T";
                    key.ncRequired = defect.forceNcCreation === "T";
                    key.isNcRequired = defect.forceNcCreation === "T";
                    key.defectCode = defectCode;
                }
            }
        }
        if (key) {
            if (key.ncRequired) {
                this.multiDefectDataGrid.getGridInstance().columnOption("isNcRequired", "allowEditing", false);
            } else {
                this.multiDefectDataGrid.getGridInstance().columnOption("isNcRequired", "allowEditing", true);
            }
        }
        this.gridRef = null;
    }

    confirmAddNewDefectCode() {
        if(this.dataObject.snSetup.reqCnfmDfctInfo === "T") {
            this.addNewDefCode = true;
            this.selectedDefectOnModal = this.getDefectCodeObject("0");
            showModal("#defectCofirmationModal");
        } else {
            this.clickDefectPlus("0");
        }
    }

    getDefectCodeObject(defectCode: string) {
        return this.dataObject.defectCodeList.filter(defect => {
            return   defect.defectCode == defectCode;
         })[0]
    }

    updateDmWhereUsedList(): void {
        const settings = this.resultAttachmentComponent.settings();
        this.resultAttachSettings = {
            ...settings,
            prevAttachGrp: 0,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.dataObject.partNumber,
                null, "Test & Insp Result Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.resultAttachSettings],
            this.resultAttachmentComponent.attachmentService,
            this.resultAttachmentComponent.lang()
        );
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                let goingToState = transitionInfo.goingToState;
                let goingToStateParams = transitionInfo.goingToStateParams;
                if (!this.hasCanceledAttachmentBars) {
                    TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                        this.hasCanceledAttachmentBars = true;
                        this.navigate([goingToState], goingToStateParams)
                    });
                    return false;
                } else {
                    setTimeout(() => {
                        this.hasCanceledAttachmentBars = false;
                    }, 0);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return true;
    }

    resetDefectCodeAndOperationCode() {
        this.dataObject.defectCodeList = this.orginalDefectCodeList;
        this.defectCodeList = this.dataObject.defectCodeList.map(obj => obj["defectCode"]);
        this.operation = null;
    }

    queryParamsChanged(): void {
        this.isQueryParamsChanged = true;
    }

    updateSkipRetestValidation(): void {
        this.skipRetestValidation = false;
    }
}

