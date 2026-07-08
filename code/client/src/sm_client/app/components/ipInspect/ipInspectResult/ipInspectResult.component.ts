import lodash from 'lodash';
import { AfterViewChecked, AfterViewInit, ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { IpInspectCommonController } from '../ipInspectCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IPInspectionResponseDTOExtended, IpInspectDomain } from '../ipInspect.domain';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpInspectService } from '../ipInspect.service';
import { ipInspectResultService } from './ipInspectResult.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { IpTypeParamsDomain } from '../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain';
import { TcDetailService } from 'src/sm_client/app/components/traceableConfiguration/tcDetail/tcDetail.service';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { InspectionCriteriaDTO } from 'src/sm_client/app/common/dataservice/dto/inspectionCriteriaDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { SerialDTO } from 'src/sm_client/app/common/dataservice/dto/serialDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SpcSetupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSetupDTO.model';
import { SaveInspectionRowRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveInspectionRowRequestDTO.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { KeyDownEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { InspectionMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/inspectionMemoRequestDTO.model';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { DefectDTO } from 'src/sm_client/app/common/dataservice/dto/defectDTO.model';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { IpTraceableHistoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipTraceableHistoryResponseDTO.model';
import { MemoTextFindFormComponent, MemoTextFindFormResponse } from 'src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { Enums, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipZoomMemoFormComponent, ZoomElementDataType } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { LinkedNcDTO } from 'src/sm_client/app/common/dataservice/dto/linkedNcDTO.model';
import { TipUidFormComponent } from 'src/sm_client/app/components/common/uidForm/tipUidForm.component';
import { SpcPastResultsDetailsStandaloneComponent, StandaloneSpcPastResultDetailParams } from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { GetTotalNcQtyForLinkedNCRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model';
import { AllCombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model';
import { CombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/combineAttachmentRequestDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { SpcNumResultsRegisterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcNumResultsRegisterRequestDTO.model';


export interface ExtendedInspectionCriteriaDTO extends InspectionCriteriaDTO {
    consumed?: boolean,
    serials?: string[],
    marked?: boolean,
}
export interface ExtendedSerialDTO extends SerialDTO {
    traceCode?: string,
    serialNum?: string,
    lotCode?: string,
    heatCode?: string,
    dateCode?: string,
    quantity?: number,
}
export interface NonconformanceListDto  {
    ncsn?:                number,
    modLinkSn?:           number,
    modLinkFrom?:         string,
    isSerialized?:        boolean,
    lotControlled?:       boolean,
    lotQty?:              number,
    ncType?:              string,
    ncTypeRev?:           number,
    traceableElements?:   TraceableElementDTO[],
    defects?:             DefectDTO[],
    factoryCode?:         string,
    location?:            string,
    programCode?:         string,
    workCenter?:          string,
    contract?:            string,
    commRefNum?:          string,
    project?:             string,
    partCriticalityCode?: string,
    drawingRev?:          string,
    transactionList?:     SerialDTO[],
    ncQty?:               number,
    inspectionQty?:       number,
}
@Component({
    selector: 'ip-inspect-result',
    templateUrl: './ipInspectResult.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipDownloadFileComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        MemoTextFindFormComponent,
        TipZoomMemoFormComponent,
        TipAuditTrailComponent,
        TipUidFormComponent,
        SpcPastResultsDetailsStandaloneComponent,
        TipQaUiSignalComponent,
        TipAttributeDirectivesModule,
        TipDateFieldModule
    ]
})
export class IpInspectResultComponent extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {
    // TFS 2569696 — gates carrying isSerialNumberTraceable from the IP flow into the NC flow.
    private readonly featureFlagService = inject(FeatureFlagService);
    angularDataService: AngularDataService;
    ipListService: ipInspectResultService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    ipInspectResultGridContainer: string;
    ipInspectResultNonTraceGridContainer: string;
    selectCriteriaGridContainer: string;
    createNcPromptGridContainer: string;
    ncTypeListGridContainer: string;
    traceableHistoryListGridContainer: string;
    readonly traceableRecord = computed(() => {
        const serialList = this.domain.inspectDetails()?.serialList;
        return serialList && serialList.length > 0;
    });
    modalContinue: Function;
    modalNo: Function;
    readonly allowPrintLabel = computed(() => {
        const details = this.domain.inspectDetails();
        return details?.ipTypeObj?.labelSn === 1 && !isObjectNullOrEmpty(details?.ipRec?.dateCompleted);
    });
    readonly inspectionViewOnly = signal<boolean>(false);
    readonly serializedRecord = computed(() => {
        const serialList = this.domain.inspectDetails()?.serialList;
        return serialList?.some(s => s.serialNum) ?? false;
    });
    readonly isCreateNcDisable = signal<boolean>(false);
    originalInspectorRemarks: string;
    readonly currentInspectorRemarks = signal<string>('');
    findFormLoaded: any;
    totalNcQtyInLinkedNC: number;
    readonly disableIpCompletionButtons = signal<boolean>(false);
    readonly quantities = signal<{
        openQuantity: number;
        qtyAcceptedChanged: number;
        qtyScrapChanged: number;
        qtyMrbChanged: number;
        qtyAcceptedNew: number;
        qtyScrapNew: number;
        qtyMrbNew: number;
    }>({
        openQuantity: 0,
        qtyAcceptedChanged: 0,
        qtyScrapChanged: 0,
        qtyMrbChanged: 0,
        qtyAcceptedNew: 0,
        qtyScrapNew: 0,
        qtyMrbNew: 0
    });

    ncExists: boolean;
    serialList: SerialDTO[] = [];
    failedCriteria: ExtendedInspectionCriteriaDTO[] = [];
    readonly criteriaSelectGridData = signal<ExtendedInspectionCriteriaDTO[]>([]);
    readonly ncTypeListGridData = signal<NcTypeExtDTO[]>([]);
    failedCritList: any[] = [];
    selectedCriteria: ExtendedInspectionCriteriaDTO[] = [];
    readonly openNcList = signal<Nonconform[]>([]);
    hasSelected: boolean;
    ipInspectResultgridCanEdit: boolean;
    readonly ipInspectResultGridConfig = signal<TipGridConfig<SerialDTO> | null>(null);
    readonly ipInspectResultGridData = signal<SerialDTO[]>([]);
    createConfigRowsData: ExtendedSerialDTO[];
    ipInspectResultNonTracegridCanEdit: boolean;
    readonly ipInspectResultNonTraceGridConfig = signal<TipGridConfig<LinkedNcDTO> | null>(null);
    readonly ipInspectResultNonTraceGridData = signal<LinkedNcDTO[]>([]);
    tOpen: boolean;
    tScrap: boolean;
    tNcr: boolean;
    tAccept: boolean;
    readonly canCreateConfig = signal<boolean>(false);
    readonly uidEnabled = signal<boolean>(false);

    readonly faiPartTypes = signal<BasicDropdownElement[]>([]);
    readonly faiFaiTypes = signal<BasicDropdownElement[]>([]);
    saveFai: boolean;
    instructionRemarksEdited: Function;
    ignoreActionItemValidationWhenCompleting: boolean;

    selectBOMPartRevContainer: string;
    readonly bomPartRevGridConfig = signal<TipGridConfig<any> | null>(null);
    inspectionData: IPInspectionResponseDTOExtended;
    specificCriteriaDTOList: InspectionCriteriaDTO[];
    readonly inspectorRemarksAttachSettings = signal<TipAttachmentSettings>(null);
    readonly traceHistoryAttachSettings = signal<TipAttachmentSettings>(null);
    ipResultTransRow: SerialDTO;
    readonly multipleSelected = signal<number>(0);
    BOMPartRevRowSelectedData: any;
    multipleTCBom: boolean;
    configurationPartRev: string;
    readonly splitCount = signal<number>(0);
    warnDispatch: string;
    combinedArrayofAllSection: any;
    traceableViewList: any[];
    nonTraceableViewList: any[];
    viewList: any[];
    readonly traceableView1 = signal<TipQaUiElement[]>([]);
    readonly traceableView2 = signal<TipQaUiElement[]>([]);
    readonly nonTraceableView1 = signal<TipQaUiElement[]>([]);
    readonly nonTraceableView2 = signal<TipQaUiElement[]>([]);
    readonly nonTraceableView3 = signal<TipQaUiElement[]>([]);
    readonly tipSfeClockComponentRef = viewChild<TipSfeClockComponent>(TipSfeClockComponent);
    infoDrilldown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    readonly infoDrilldownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    zoomMemoFormComponent = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    readonly zoomMemoFormComponentRef = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    readonly splitCountForm = viewChild<ElementRef>('splitCountForm');
    readonly validateToolsWarnModal = viewChild<ElementRef>('validateToolsWarnModal');
    readonly validateToolsPreventModal = viewChild<ElementRef>('validateToolsPreventModal');
    readonly warningMessageYesNo = viewChild<ElementRef>('warningMessageYesNo');
    readonly ipWarningMessageResult = viewChild<ElementRef>('ipWarningMessageResult');
    readonly faiCompletionModal = viewChild<ElementRef>('faiCompletionModal');
    readonly createNcPrompt = viewChild<ElementRef>('createNcPrompt');
    readonly ipCriteriaSelectModal = viewChild<ElementRef>('ipCriteriaSelectModal');
    readonly ncTypeSelectModal = viewChild<ElementRef>('ncTypeSelectModal');
    readonly ncQtySelect = viewChild<ElementRef>('ncQtySelect');
    readonly historyModal = viewChild<ElementRef>('historyModal');
    readonly sfeSnCreateConfigModal = viewChild<ElementRef>('sfeSnCreateConfigModal');
    readonly warningMessYesNoUseDefaultOperation = viewChild<ElementRef>('warningMessYesNoUseDefaultOperation');
    readonly noTcBomWarningMessYesNo = viewChild<ElementRef>('noTcBomWarningMessYesNo');
    readonly singleTcBomWarningMessYesNo = viewChild<ElementRef>('singleTcBomWarningMessYesNo');
    readonly bomPartRevisionModal = viewChild<ElementRef>('bomPartRevisionModal');
    readonly warningMessYesNoUseTraceableBom = viewChild<ElementRef>('warningMessYesNoUseTraceableBom');
    readonly validationWarningMess = viewChild<ElementRef>('validationWarningMess');
    readonly validationWarningMessYesNo = viewChild<ElementRef>('validationWarningMessYesNo');
    readonly traceableHistoryModal = viewChild<ElementRef>('traceableHistoryModal');
    readonly inspectorRemarksEditor = viewChild<DxHtmlEditorComponent>('inspectorRemarksEditor');
    readonly ipInspectResultGrid = viewChild<GridComponent>('ipInspectResultGrid');
    readonly createNcPromptGrid = viewChild<GridComponent>('createNcPromptGrid');
    readonly selectCriteriaGrid = viewChild<GridComponent>('selectCriteriaGrid');
    readonly selectBOMPartRevGrid = viewChild<GridComponent>('selectBOMPartRevGrid');
    readonly traceableHistoryListGrid = viewChild<GridComponent>('traceableHistoryListGrid');
    readonly inspectorRemarksAttach = viewChild<TipAttachmentBarComponent>('inspectorRemarksAttach');
    readonly inspectorRemarks = viewChild<TipAttachmentBarComponent>('inspectorRemarks');
    readonly traceHistoryAttach = viewChild<TipAttachmentBarComponent>('traceHistoryAttach');
    readonly ncTypeGrid = viewChild<GridComponent>('ncTypeGrid');
    snSetup: any;
    inspByFlag: boolean;
    critListMessage: string;
    warnMessage: string;
    faiComplete: boolean;
    faiPartType: string;
    faiFaiType: string;
    readonly faiSerialNumber = signal<string>('');
    spcSetup: SpcSetupDTO;
    readonly faiPartialReason = signal<string>('');
    faiSupplierCode: string;
    faiPONumber: string;
    ClockOffCompletingSFEOP: boolean;
    savedDataWarningMsgs: string[];
    serialUpdated: boolean;
    readonly createNcPromptGridConfiguration = signal<TipGridConfig<Nonconform> | null>(null);
    saveMode: string;
    processMode: string;
    ncStatus: string;
    ncNumber: string;
    ncsn: number;
    readonly selectCriteriaGridConfig = signal<TipGridConfig<InspectionCriteriaDTO> | null>(null);
    allCriteriaUsed: boolean;
    readonly ncTypeListGridConfig = signal<TipGridConfig<NcTypeExtDTO> | null>(null);
    selectedNcType: NcTypeExtDTO;
    lotQty: number;
    inspectionQty: number;
    ncQty: number;
    tempNonconformanceListDto: NonconformanceListDto;
    snPwadmin: SnPwadmin;
    fromState: string;
    readonly tccTopView = signal<TipQaUiElement[]>([]);
    readonly tccMiddleView = signal<TipQaUiElement[]>([]);
    readonly tccBottomView = signal<TipQaUiElement[]>([]);
    tccData: any;
    defaultOperationWarningMessage: string;
    enableDefaultOperationCodeForNewTC: boolean;
    defaultOperationCode: string;
    promptWhenSNAssignTCCreateIsInited: boolean;
    partRevWarningMessage: string;
    readonly snBOMUpperList = signal<SnBomUpper[]>([]);
    onlyCreateSNUpper: boolean;
    bomPartRevExits: boolean;
    skipOperationCodeValidation: boolean;
    skipBomUpperLevelValidation: boolean;
    failedSerialList: string[];
    validationWarningMessage: string;
    operationCodeField: boolean;
    NO_TRACEABLE_BOM_FOR_PN: boolean;
    serialNumberValidationFailed: boolean;
    readonly traceableHistoryListGridConfig = signal<TipGridConfig<IpTraceableHistoryResponseDTO> | null>(null);
    readonly traceableHistoryListGridData = signal<IpTraceableHistoryResponseDTO[]>([]);
    selectTraceHistRow: IpTraceableHistoryResponseDTO;
    readonly traceHistoryMemoText = signal<string>('');
    moduleTypeForStandardRemark: string;
    inspectorRemarkFirstLoad: boolean;
    linkedNCExist: boolean;
    acceptedIpTransactPkList: number[];
    prevInspectorsAttachGrp; number;
    memoTextFindForm = new LazyLoadedChildHelper<MemoTextFindFormComponent>();
    readonly memoTextFindFormRef = viewChild<MemoTextFindFormComponent>(MemoTextFindFormComponent);
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    readonly auditTrailComponentRef = viewChild<TipAuditTrailComponent>(TipAuditTrailComponent);
    readonly tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    self: IpInspectResultComponent;

    readonly tipUidFormComponent = viewChild<TipUidFormComponent>(TipUidFormComponent);

    spcResultDetailsComponent = new LazyLoadedChildHelper<SpcPastResultsDetailsStandaloneComponent>();
    readonly spcResultDetailsComponentRef = viewChild<SpcPastResultsDetailsStandaloneComponent>(SpcPastResultsDetailsStandaloneComponent);

    constructor(readonly domain: IpInspectDomain, readonly ipTypeParamsDomain: IpTypeParamsDomain, readonly tipSharedService: TipSharedService, readonly ipInspectService: IpInspectService, readonly ipInspectResultService: ipInspectResultService, notificationService: NotificationService, readonly tcDetailService: TcDetailService, protected router: Router) {
        super('ipInspectResult', domain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;

        this.setupLazyLoadedHelpers();
        this.setupDataSourceTracking();
    }

    // Wire up viewChild signals to LazyLoadedChildHelpers
    private setupLazyLoadedHelpers() {
        effect(() => {
            const tipSfeClock = this.tipSfeClockComponentRef();
            if (tipSfeClock) this.domain.tipSfeClockComponent.componentSetter(tipSfeClock);
        });

        effect(() => {
            const infoDrilldown = this.infoDrilldownRef();
            if (infoDrilldown) this.infoDrilldown.componentSetter(infoDrilldown);
        });

        effect(() => {
            const zoomMemo = this.zoomMemoFormComponentRef();
            if (zoomMemo) this.zoomMemoFormComponent.componentSetter(zoomMemo);
        });

        effect(() => {
            const memoTextFind = this.memoTextFindFormRef();
            if (memoTextFind) this.memoTextFindForm.componentSetter(memoTextFind);
        });

        effect(() => {
            const auditTrail = this.auditTrailComponentRef();
            if (auditTrail) this.auditTrailComponent.componentSetter(auditTrail);
        });

        effect(() => {
            const spcDetails = this.spcResultDetailsComponentRef();
            if (spcDetails) this.spcResultDetailsComponent.componentSetter(spcDetails);
        });
    }

    // Track domain.inspectDetails and quantities changes and update element dataSources reactively
    private setupDataSourceTracking() {
        effect(() => {
            const ipRec = this.domain.inspectDetails()?.ipRec;
            const quantities = this.quantities();

            if (!ipRec) return;

            // Helper to determine if element uses quantities dataSource
            const isQuantitiesField = (bindValue: string) =>
                bindValue in quantities; // Check if bindValue is a key in quantities object

            // Update traceable views - preserve which elements use quantities vs ipRec
            this.traceableView1.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: isQuantitiesField(el.bindValue as string) ? quantities : ipRec
                }))
            );
            this.traceableView2.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: isQuantitiesField(el.bindValue as string) ? quantities : ipRec
                }))
            );

            // Update non-traceable views - preserve which elements use quantities vs ipRec
            this.nonTraceableView1.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: isQuantitiesField(el.bindValue as string) ? quantities : ipRec
                }))
            );
            this.nonTraceableView2.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: isQuantitiesField(el.bindValue as string) ? quantities : ipRec
                }))
            );
            this.nonTraceableView3.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: isQuantitiesField(el.bindValue as string) ? quantities : ipRec
                }))
            );
        });
    }

    ngOnInit(): void {
        this.self = this;
        this.ipInspectResultGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_RESULT_TRACEABLE_CONTAINER;
        this.ipInspectResultNonTraceGridContainer = 'ipInspectResultNonTraceGridContainer';
        this.selectCriteriaGridContainer = 'selectCriteriaGridContainer';
        this.createNcPromptGridContainer = 'createNcPromptGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.traceableHistoryListGridContainer = 'traceableHistoryListGridContainer';
        this.modalContinue = () => null;
        this.modalNo = () => null;
        this.isCreateNcDisable.set(false);
        this.originalInspectorRemarks = "";
        this.currentInspectorRemarks.set("");
        this.findFormLoaded = {};
        this.totalNcQtyInLinkedNC = 0;
        this.disableIpCompletionButtons.set(false);
        this.quantities.set({
            openQuantity: 0,
            qtyAcceptedChanged: 0,
            qtyScrapChanged: 0,
            qtyMrbChanged: 0,
            qtyAcceptedNew: 0,
            qtyScrapNew: 0,
            qtyMrbNew: 0
        });
        this.activate();
        this.getTotalNcQtyForLinkedNC();
        this.getSnSetup();
        this.getPwadmin();
        this.ncExists = false;
        this.serialList = [];
        this.failedCriteria = [];
        this.criteriaSelectGridData.set([]);
        this.ncTypeListGridData.set([]);
        this.failedCritList = [];
        this.selectedCriteria = [];
        this.openNcList.set([]);
        this.hasSelected = false;
        this.ipInspectResultgridCanEdit = (this.canEditIP() && this.domain.inspectDetails()?.ipRec?.inspStatus == 'C'
            && this.domain.inspectDetails()?.ipPwadmin?.editClosedSerial === 'T');
        this.ipInspectResultGridData.set([]);
        this.ipInspectResultNonTracegridCanEdit = false;
        this.ipInspectResultNonTraceGridData.set([]);
        this.tOpen = false;
        this.tScrap = false;
        this.tNcr = false;
        this.tAccept = false;
        this.canCreateConfig.set(true);
        this.uidEnabled.set(false);
        this.fromState = this.stateInfoService.stateInfo.previousState;
        this.ipResultTransRow = {};
        this.inspectionData = { "ipRec": {} };
        this.inspectorRemarkFirstLoad = false;

        this.faiPartTypes.set([ { "id": 'D', "name": this.lang().DETAIL }, { "id": 'A', "name": this.lang().ASSEMBLY } ]);
        this.faiFaiTypes.set([ { "id": 'P', "name": this.lang().PARTIAL }, { "id": 'F', "name": this.lang().FULL } ]);
        this.saveFai = false;
        this.acceptedIpTransactPkList = [];

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CHANGED', () => {
            this.unlockIP( false );
            this.getData();
        });

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_SAVE', () => {
            this.saveIpRecord();
        });

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CANCEL', () => {
            this.resetToOrig();
        });

        this.instructionRemarksEdited = () => {
            this.updateInstructionRemarks();
        };
        this.ignoreActionItemValidationWhenCompleting = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.attachmentBarSetup();
        this.getData().then(() => {
            this.setEditorConfigForInspRem();
            this.initGrids();
            this.ipInspectResultGridConfig.set(this.getIpInspectResultGridConfig( this.lang() ));
            this.ipInspectResultNonTraceGridConfig.set(this.getIpInspectResultNonTraceGridConfig( this.lang() ));

            if (this.tipSharedService.navigationService.getCurrentParams().ncsn > 0
                && this.tipSharedService.stateInfoService.getPreviousState().includes("/app/nonconformance")
                && this.tipSharedService.navigationService.getCurrentParams().isHistoryModalOpen) {
                this.openIpNcHist();
            }
        });
    }

    ngAfterViewChecked(): void {
        let instructionEditorId = this.traceableRecord()? "ipInspectResultHTMLEditor1": "ipInspectResultHTMLEditor2";
        if (this.inspectorRemarkFirstLoad && !lodash.isEmpty(document.getElementById(instructionEditorId))) {
            this.inspectorRemarkFirstLoad = false;
            this.setEditorConfigForInspRem();
        }
    }

    initGrids () {
        this.selectBOMPartRevContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;
        this.bomPartRevGridConfig.set(this.getBomPartRevisionGrid( this.lang() ));
    }

    activate () {
        super.activate();
    }

    getData () {
        if ( this.domain.ipSelectRow()?.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            return this.getInspectionData().then( data => {
                this.inspectorRemarkFirstLoad = true;
                this.getIpInspectorMemo();
                this.calculateOpenQuantity();
                this.inspectionData = this.domain.inspectDetails();
                this.specificCriteriaDTOList = this.inspectionData?.specificCriteriaDTOList;
                this.serialList = this.inspectionData.serialList;
                this.ipInspectResultGridData.set(this.serialList);
                this.ipInspectResultNonTraceGridData.set(this.inspectionData.linkedNcRecords);
                this.bindDataToScreen();
                this.inspectorRemarksAttachSettings.update(settings => ({...settings, attachmentGrp: this.inspectionData.ipRec.attachmentGrp}));
                this.prevInspectorsAttachGrp = this.inspectionData.ipRec.attachmentGrp;
                this.getTotalNcQtyForLinkedNC();
                this.ipInspectResultgridCanEdit = (this.canEditIP() && this.domain.inspectDetails().ipRec.inspStatus == 'C' && this.domain.inspectDetails().ipPwadmin.editClosedSerial === 'T');
                this.checkNcWorkFlowValidation();
                this.checkToDisableIpCompletionButtons();
                this.setMeasurementFailed(this.specificCriteriaDTOList);
            } );
        } else {
            return Promise.resolve();
        }
    }

    async checkToDisableIpCompletionButtons() {
        let partNumber = lodash.get(this.inspectionData, 'ipRec.partNumber');
        let businessUnit = lodash.get(this.inspectionData, 'ipRec.businessUnit');
        let holdItemMasterData = await this.getItemMasterHoldData(partNumber, businessUnit);
        this.disableIpCompletionButtons.set(!isNullOrUndefined(holdItemMasterData)
            && holdItemMasterData.partIsOnHold == 'T'
            && holdItemMasterData.holdCompleteInspect == 'T');
        setTimeout(() => {}, 0);
    }

    getIpInspectResultGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipInspectResultGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getDispositionListColumns( lang, this );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': (this.canEditIP() && this.domain.inspectDetails().ipRec.inspStatus == 'C'
                && this.domain.inspectDetails().ipPwadmin.editClosedSerial === 'T'),
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            var dataGrid = e.component;
            var lastSelectedRow = !isObjectNullOrEmpty(this.ipResultTransRow)? this.ipResultTransRow: null;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( [0] );
                if ( e.component.getSelectedRowsData()[0] ) {
                    e.component.selectRowsByIndexes( [0] );
                    //this.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    this.ipResultTransRow = e.component.getSelectedRowsData()[0];
                    this.updateUidEnabled();
                }
            } else if ( keys.length < 1 && lastSelectedRow ) {
                e.component.selectRowsByIndexes( [e.component.getRowIndexByKey( lastSelectedRow )] );
            }
            this.multipleSelected.set(e.component.getSelectedRowsData().length);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    let rowData = e.data;
                    if (rowData && rowData.childNcsn) {
                        let params: any = {
                            "ncsn": rowData.childNcsn,
                            "stateToReturn": this.stateInfoService.getCurrentState()
                        };
                        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution")) {
                            this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], params);
                        } else {
                            this.navigate(['/app/nonconformance/ncidentification'], params);
                        }
                    }
                } else {
                    if ( e.key ) {
                        this.ipResultTransRow = e.key;
                        e.component.selectRows(e.key, false);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = ( selectedRows ) => {
            this.canCreateConfig.set(this.canCreateConfiguration( selectedRows.selectedRowsData ));
            this.updateUidEnabled();
            this.refreshDataSource.update(v => v + 1);
        };
        gridConfig.onRowUpdated = (e) => {
            this.setHasChanged();
        };

        return gridConfig;
    }

    getIpInspectResultNonTraceGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipInspectResultNonTraceGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getIpResultLinkedNcGridColumns( lang );
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                let rowData = e.data;
                if (rowData && rowData.ncsn) {
                    this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": rowData.ncsn, "stateToReturn": this.stateInfoService.getCurrentState() });
                }
            }
        };
        return gridConfig;
    }

    updateUidEnabled(): void {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        if (rows.length === 0) {
            this.uidEnabled.set(false);
            return;
        }
        for (let row of rows) {
            if (!row.serialNum) {
                this.uidEnabled.set(false);
                return;
            }
        }
        this.uidEnabled.set(true);
    }

    getBomPartRevisionGrid(lang): any {
        let gridConfig =GridComponent.getGridDefaultConfig(this.selectBOMPartRevContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getBomPartRevListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData()[0];
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    nonOpenAllowed(): boolean {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (row.mrpStatus != 'O') {
                    return false;
                }
            }
            return true;
        }
    }

    openAllowed(): boolean {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (!row.mrpStatus || (row.mrpStatus == 'O') || (row.mrpStatus == 'N' && row.childNcsn)) {
                    return false;
                }
            }
            return true;
        }
    }

    calculateOpenQuantity(): void {
        let totRem = this.getNum( this.domain.inspectDetails().ipRec.qtyAccepted );
        totRem += this.getNum( this.domain.inspectDetails().ipRec.qtyScrap );
        totRem += this.getNum( this.domain.inspectDetails().ipRec.qtyMrb );
        totRem += this.getNum( this.quantities().qtyAcceptedChanged );
        totRem += this.getNum( this.quantities().qtyScrapChanged );
        totRem += this.getNum( this.quantities().qtyMrbChanged );
        this.quantities.update(q => ({...q, openQuantity: this.getNum( this.domain.inspectDetails().ipRec.lotQty ) - totRem}));
    }

    getNum(val): number {
        val = +val || 0;
        return val;
    }

    getIpInspectorMemo () {
        if ( this.domain.inspectDetails().ipRec.lotResultMtsn ) {
            let ipParams: MemoRequestDTO = {
                "businessUnit": this.domain.inspectDetails().ipRec.businessUnit,
                "moduleType":   'IP',
                "rStatus":      'A',
                "mtsn":         this.domain.inspectDetails().ipRec.lotResultMtsn
            };
            this.ipInspectResultService.getMemoText( ipParams ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data ) {
                        this.currentInspectorRemarks.set(data.text);
                        this.originalInspectorRemarks = lodash.cloneDeep(this.currentInspectorRemarks());
                    }
                }
            } );
        } else {
            this.currentInspectorRemarks.set("");
            this.originalInspectorRemarks = "";
        }
    }

    bindDataToScreen () {
        this.loadIpInspectResultUILayout();
    }

    loadIpInspectResultUILayout () {
        if (this.ipTypeParamsDomain && this.isFromIpUiConfig()) {
            this.myType =  this.ipTypeParamsDomain.selectedListRow ? this.ipTypeParamsDomain.selectedListRow : null;
        } else {
            this.myType = this.domain.getIsStateFromIpUIConfig() ? this.domain.ipType : this.domain.inspectDetails() ? this.domain.inspectDetails().ipTypeObj : null;
        }
        this.defaultUiFields();
        this.formatDate();
        this.assignViewDataSources( this.traceableRecord() );
        if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
            if (this.canEditIP()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.inspectionData.ipRec.ipsn).then( data => {
                    if (!objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage.set(this.getVariMessage(data.message));
                            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage.set(this.generateRecordLockInfoMessage(data));
                                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.inspectionData.ipRec);
                        }
                    }
                });
            }
        }

        if (!this.canEditIP()) {
            this.setScreenViewOnly();
        }
        this.refreshDataSource.update(v => v + 1);
    }
    assignViewDataSources ( traceableRecord ) {
        this.combinedArrayofAllSection = [];

        var i = 0;
        if ( traceableRecord ) {
            for ( i = 0; i < this.traceableViewList.length; i++ ) {
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.traceableViewList[i] );
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.traceableViewList[i] );
            }
        } else {
            for ( i = 0; i < this.nonTraceableViewList.length; i++ ) {
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.nonTraceableViewList[i] );
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.nonTraceableViewList[i] );
            }
        }

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( this.combinedArrayofAllSection );
    }

    assignViewList () {
        for ( var i = 0; i < this.viewList.length; i++ ) {
            this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.viewList[i] );
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.viewList[i] );
        }
    }
    formatDate () {
        this.domain.inspectDetails().ipRec.dateInsp = dateToFrmtDateDetailedWithoutAmPm(this.domain.inspectDetails().ipRec.dateInsp, true);
        this.domain.inspectDetails().ipRec.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(this.domain.inspectDetails().ipRec.dateCompleted, true);
    }

    drilldownInspectedBy () {
        this.showInfoDrillDown(this.domain.inspectDetails().ipRec.inspBy, this.lang().INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrillDown(value: string, caption: string, type: Enums["INFO_DRILLDOWN_TYPE"] | INFO_DRILLDOWN_TYPE) {
        this.infoDrilldown.loadComponent().then(element => {
            element.viewInfoDrilldown(value, caption, type)
        });
    }

    defaultUiFields () {
        //traceableview, has SN
        if ( this.traceableRecord() ) {
            const view1 = [
                    {
                        "id":             "inspQuantity",
                        "elementType":    "number",
                        "displayLabelID": "INSPQTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "lotQty",
                    },
                    {
                        "id":             "openQuantity",
                        "elementType":    "number",
                        "displayLabelID": "OPEN_QTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.quantities(),
                        "bindValue":      "openQuantity",
                    },
                    {
                        "id":             "AcceptedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_ACCEPTED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyAccepted",
                    },
                    {
                        "id":             "scrapQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_SCRAPPED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyScrap",
                    },
                    {
                        "id":             "nonconformQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_NCR",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyMrb",
                    }
    ];
            const view2 = [
                    {
                        "id":                "inspectStartDate",
                        "elementType":       "date",
                        "displayLabelID":    "DATE_INSP_STARTED",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T') || this.domain.lockedByOther(),
                        "ngChangeEvent":     this.setHasChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "dateInsp"
                    },
                    {
                        "id":             "inspectCompleteDate",
                        "elementType":    "date",
                        "displayLabelID": "DATE_INSP_COMPLETE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "dateCompleted"
                    },
                    {
                        "id":                      "inspectedBy",
                        "elementType":             "lowercaseinput",
                        "displayLabelID":          "INSPECTED_BY",
                        "isVisible":               true,
                        "isReadOnly":              !this.canEditIP() || this.domain.inspectDetails().ipRec.inspStatus == 'C' || this.domain.inspectDetails().ipPwadmin.allowEditInspectBy != 'T',
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":               "inspBy",
                        "ngChangeEvent":           this.inspByChanged.bind(this),
                        "isDrilldown":             true,
                        "drilldownClickEvent":     this.drilldownInspectedBy.bind(this)
                    },
                    {
                        "id":                "countryOrigin",
                        "maxlength":         3,
                        "elementType":       "input",
                        "displayLabelID":    "COUNTRY_ORIGIN",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEvent":     this.countryOfOriginChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "country"
                    },
                    {
                        "id":                "additionalChanges",
                        "elementType":       "input",
                        "displayLabelID":    "ADDITIONAL_CHANGES",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEvent":     this.additionalChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "additionalChanges"
                    }
    ];
            this.traceableView1.set(view1);
            this.traceableView2.set(view2);
            this.traceableViewList = [view1, view2];
        } else {
            //nontraceable view, no SN
            const nonView1 = [
                    {
                        "id":             "inspQuantity",
                        "elementType":    "number",
                        "displayLabelID": "INSPQTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "lotQty"
                    },
                    {
                        "id":             "openQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_OPEN",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.quantities(),
                        "bindValue":      "openQuantity",
                        "defaultValue":   0
                    }
    ];
                const nonView2 = [
                    {
                        "id":             "AcceptedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_ACCEPTED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyAccepted",
                        "defaultValue":   0
                    },
                    {
                        "id":              "AcceptedQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "ACCEPTED_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedQty !== 'T'),
                        "dataSource":      this.quantities(),
                        "bindValue":       "qtyAcceptedChanged",
                        "ngBlurEvent":     this.updateNewAcceptedQuantity.bind(this),
                        "defaultValue":    0
                    },
                    {
                        "id":             "AcceptedQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "ACCEPTED_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.quantities(),
                        "bindValue":      "qtyAcceptedNew",
                        "defaultValue":   0
                    },
                    {
                        "id":             "ScrappedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_SCRAPPED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyScrap",
                        "defaultValue":   0
                    },
                    {
                        "id":              "ScrappedQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "SCRAPPED_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedQty !== 'T'),
                        "dataSource":       this.quantities(),
                        "bindValue":       "qtyScrapChanged",
                        "ngBlurEvent":     this.updateNewScrappedQuantity.bind(this),
                        "defaultValue":    0
                    },
                    {
                        "id":             "ScrappedQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "SCRAPPED_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.quantities(),
                        "bindValue":      "qtyScrapNew",

                    },
                    {
                        "id":             "NonconformingQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_NONCONFORMING",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "qtyMrb",
                        "defaultValue":   0
                    },
                    {
                        "id":              "NonconformingQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "NONCONFORMING_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedQty !== 'T'),
                        "dataSource":      this.quantities(),
                        "bindValue":       "qtyMrbChanged",
                        "ngBlurEvent":     this.updateNewNonconformQuantity.bind(this),
                        "defaultValue":    0
                    },
                    {
                        "id":             "NonconformingQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "NONCONFORMING_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.quantities(),
                        "bindValue":      "qtyMrbNew",
                        "defaultValue":   0
                    }
    ];
            const nonView3 = [
                    {
                        "id":                "inspectStartDate",
                        "elementType":       "datetime",
                        "displayLabelID":    "DATE_INSPECTION_STARTED",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEvent":     this.setHasChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "dateInsp"
                    },
                    {
                        "id":             "inspectCompleteDate",
                        "elementType":    "datetime",
                        "displayLabelID": "DATE_INSP_COMPLETE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":      "dateCompleted"
                    },
                    {
                        "id":                      "inspectedBy",
                        "elementType":             "lowercaseinput",
                        "displayLabelID":          "INSPECTED_BY",
                        "isVisible":               true,
                        "isReadOnly":              !this.canEditIP() || this.domain.inspectDetails().ipRec.inspStatus == 'C' || this.domain.inspectDetails().ipPwadmin.allowEditInspectBy != 'T',
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":               "inspBy",
                        "ngChangeEvent":           this.inspByChanged.bind(this),
                        "isDrilldown":             true,
                        "drilldownClickEvent":     this.drilldownInspectedBy.bind(this)
                    },
                    {
                        "id":                "countryOrigin",
                        "elementType":       "input",
                        "maxlength":         3,
                        "displayLabelID":    "COUNTRY_ORIGIN",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T') || this.domain.lockedByOther(),
                        "ngChangeEvent":     this.countryOfOriginChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "country"
                    },
                    {
                        "id":                "additionalChanges",
                        "elementType":       "input",
                        "displayLabelID":    "ADDITIONAL_CHANGES",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus === 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEvent":     this.additionalChanged.bind(this),
                        "dataSource": this.domain.inspectDetails().ipRec,
                        "bindValue":         "additionalChanges"
                    }
    ];
            this.nonTraceableView1.set(nonView1);
            this.nonTraceableView2.set(nonView2);
            this.nonTraceableView3.set(nonView3);
            this.nonTraceableViewList = [nonView1, nonView2, nonView3];
        }
    }

    attachmentBarSetup () {
        this.inspectorRemarksAttachSettings.set({
            "isViewOnly":          !this.canEditIP() || this.domain.lockedByOther(),
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.traceHistoryAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.setupAttachBars( this.inspectorRemarksAttachSettings() );
        this.setupAttachBars( this.traceHistoryAttachSettings() );
        if(this.traceableRecord()) {
            this.domain.allAttachmentBars = [ this.inspectorRemarksAttach(), this.traceHistoryAttach() ];
        } else {
            this.domain.allAttachmentBars = [ this.inspectorRemarks(), this.traceHistoryAttach() ];
        }
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            setTimeout( "$( '#" + this.focusId + "' ).focus()", 10 );
            this.focusId = "";
        }
    }

    canSplitRecord () {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        if(dataGrid) {
            let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : null;
            if ( selectedRows && selectedRows[0] && selectedRows[0].mrpStatus === "O" && selectedRows[0].quantity > 1 ) {
                return true;
            }
        }
        return false;
    }

    splitRecord () {
        showModal(this.splitCountForm()?.nativeElement);
    }

    executeSplit () {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let selectedQty = selectedRows[0].quantity;
        let key = selectedRows[0].ipTransactSn;
        // validate
        if ( this.splitCount() >= selectedQty ) {
            let str = this.lang().TRACEABLE_SPLIT_ERR;
            this.warningMessage.set(str.replace( "%1%", selectedQty ));
            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                this.warnClick();
            });
            this.domain.focusId = "splitCount";
            this.warnDispatch = "split";
            return;
        }
        hideModal(this.splitCountForm()?.nativeElement);
        // do split
        let newQty = selectedQty - this.splitCount();
        // create duplicate record
        // find record
        let exist = this.domain.inspectDetails().serialList.find ( function ( item ) {
            return item.ipTransactSn == key;
        } );
        // copy
        let newTrans = lodash.cloneDeep( exist );
        // update values
        newTrans.quantity = this.splitCount();
        newTrans.ipTransactSn = 0;
        delete newTrans.ipTransactPk;
        // mutate serialList in place (preserves shared references), spread outer object to trigger OnPush
        this.domain.inspectDetails.update( d => {
             d.serialList.push( newTrans ); 
             return { ...d }; 
            } 
        );
        // update existing record
        exist.quantity = newQty;
        this.ipInspectResultGridData.set( this.domain.inspectDetails().serialList );
        this.dataModified();
    }

    warnClick () {
        switch ( this.warnDispatch ) {
            case "split":
                setTimeout( "$( '#splitCountInput' ).focus()", 10 );
                break;
            default:
                break;
        }
        this.warnDispatch = null;
        this.doFocus();
    }

    enableDisableFields () {
        if ( this.inspectionData.ipTypeObj.lockInspectedBy == "F" ) {
            this.lookUpUIElementById.get("inspectedBy").isReadOnly = false;
        }

        //Todo find inspect start date in typeObject
        if ( this.inspectionData.ipTypeObj.alwDtEntOnLot == "T" ) {
            this.lookUpUIElementById.get("inspectStartDate").isReadOnly = false;
        }
        this.lookUpUIElementById.get("partRevision").isReadOnly = this.snSetup.revFromBomRecv == "N" ? false : true;
    }

    AcceptAllTraceable () {
        for(let ipInspectResult of this.ipInspectResultGridData()) {
            if (ipInspectResult.mrpStatus == "O") {
                let qty = ipInspectResult.quantity;
                ipInspectResult.mrpStatus = "A";
                this.domain.inspectDetails().ipRec.qtyAccepted += qty;
                this.acceptedIpTransactPkList.push(ipInspectResult.ipTransactPk);
            }
        }
        this.calculateOpenQuantity();
        this.completionsClick();
    }

    AcceptAllNonTraceable() {
        this.quantities.set({
            openQuantity: 0,
            qtyAcceptedChanged: 0,
            qtyScrapChanged: 0,
            qtyMrbChanged: 0,
            qtyAcceptedNew: 0,
            qtyScrapNew: 0,
            qtyMrbNew: 0
        });
        let openQty =  this.inspectionData.ipRec.lotQty - (this.inspectionData.ipRec.qtyMrb + this.inspectionData.ipRec.qtyScrap);
        this.inspectionData.ipRec.qtyAccepted = openQty;
        this.completionsClick();
    }

    inspByChanged() {
        this.inspByFlag = true;
        this.dataModified();
        this.setHasChanged();
    }

    countryOfOriginChanged() {
        this.dataModified();
        this.setHasChanged();
    }

    completionsClick(ignoreRequiredToolValidation?, ignorePassFailValidation?) {

        // SFE Action Item validation
        if (this.domain.isShopFloorIP() && !this.ignoreActionItemValidationWhenCompleting) {
            let actionItem = lodash.find(this.domain.externalDomain.workOrderActionItemList, (record) => {
                return record.status !== 'CLS' &&
                    record.stepOrder === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                    record.stepOrderSub === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                    record.operationCode === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationCode;
            });
            if (actionItem) {
                if (this.domain.externalDomain.currentOperationInfo.operation.alwProcOpenActionItem == 'P') {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_CLOSE_ACTION_ITEMS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                } else if (this.domain.externalDomain.currentOperationInfo.operation.alwProcOpenActionItem == 'M') {
                    this.messageDialogBoxService.show(this.getVariMessage("ONE_OR_MORE_ACTION_ITEMS_NOT_CLOSED"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.ignoreActionItemValidationWhenCompleting = true;
                            this.completionsClick(ignoreRequiredToolValidation, ignorePassFailValidation);
                        }
                    });
                    return;
                }
            }
        } else {
            this.ignoreActionItemValidationWhenCompleting = false;
        }

        if (this.inspectionData.ipTypeObj.preventCompleteWoNc == "T") {
            this.getAvailableNcCriteria();
            if (this.failedCriteria.length > 0) {
                this.messageDialogBoxService.show(this.getVariMessage("A_LINKED_NC_IS_REQUIRED_FOR_THIS_INSPECTION_AS_ONE_OR_MORE_CRITERIA_HAVE_A_FAIL_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.resetToOrig();
                return;
            }
        }
        if (this.quantities().openQuantity < 1) {
            if (!this.performMilStd1916Validation()) {
                this.resetToOrig();
                return;
            }
            if (ignoreRequiredToolValidation || this.domain.ipSetup().toolNumbersEntered === 'N'
                || this.validateRequiredTools(false)) {
                if (ignorePassFailValidation || this.performPassFailValidation(false)) {
                    this.requireTextValidation(this.inspectionData.ipTypeObj, this.inspectionData.specificCriteriaDTOList).then(res => {
                        if (this.completionValidations() == true) {
                            //check Open nc's then save
                            this.checkOpenUnlinkedNc();
                            // this.checkOpenNc();
                        } else {
                            this.resetToOrig();
                            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                                this.warnClick();
                            });
                        }
                    }, reason => {
                        if (reason) {
                            this.resetToOrig();
                            this.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                }
            }
        } else {
            this.resetToOrig();
            this.warningMessage.set(this.lang().INSPECTION_OPEN_QTY_GREATER_THEN_ZERO);
            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                this.warnClick();
            });
        }
    }

    additionalChanged() {
        this.dataModified();
        this.setHasChanged();
    }

    performPassFailValidation(warnContinue) {
        let isValid = true;
        //Check for Req Pass Fail Validation
        if (("M" == this.inspectionData.ipTypeObj.reqPassFail)) {
            let specificCriteriaList = this.domain.inspectDetails().specificCriteriaDTOList;
            let failedCritCodes = this.requirePassFailValidation(specificCriteriaList);
            if (failedCritCodes.size > 0) {
                isValid = false;
                const failedCodesString = Array.from(failedCritCodes).join(', ');
                let warningMessage = this.lang().PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", failedCodesString);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.completionsClick(true, true);
                        } else {
                            this.resetToOrig();
                        }
                    });
            }
        }
        return isValid;
    }

    performMilStd1916Validation() {
        let isValid = true;
        let specificCriteriaList = this.domain.inspectDetails().specificCriteriaDTOList;
        const failedcriteriaCodes = new Set<string>();

        for (var i = 0; i < specificCriteriaList.length; i++) {
            if (specificCriteriaList[i].planCode == "1916" && specificCriteriaList[i].measurementType == "V"
            && specificCriteriaList[i].critIs100PctRequired == "T"
            && (specificCriteriaList[i].passQty + specificCriteriaList[i].failQty) < this.inspectionData.ipRec.lotQty) {
                failedcriteriaCodes.add(specificCriteriaList[i].critCode);
            }
        }
        if (failedcriteriaCodes.size > 0) {
            isValid = false;
            const failedCodesString = Array.from(failedcriteriaCodes).join(', ');
            let warningMessage = this.lang().PREVENT_COMPLETION_1916.replace("%1%", failedCodesString);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    //Validate required tools usage
    validateRequiredTools(warnContinue: boolean) {
        let isValid = true;
        let toolNumberRequiredValid = true;
        let ipToolUsageData = this.domain.inspectDetails().ipToolUsageData;
        let critRequiredTools = lodash.cloneDeep(this.domain.inspectDetails().critRequiredTools);
        let specificCriteriaList = this.domain.inspectDetails().specificCriteriaDTOList;

        if (!warnContinue) {
            this.critListMessage = "";
            this.warnMessage = "";
            let validateToolsEntered = this.domain.ipSetup().toolNumbersEntered ? this.domain.ipSetup().toolNumbersEntered : null;
            for (let i = 0; i < specificCriteriaList.length; i++) {
                if (specificCriteriaList[i].toolNumbersRequired == "T") {
                    let toolUsedCount = 0;
                    for (let j = 0; j < this.inspectionData.ipToolUsageData.length; j++) {
                        if (this.inspectionData.ipToolUsageData[j].critSn == specificCriteriaList[i].critSN) {
                            toolUsedCount++;
                        }
                    }
                    if (specificCriteriaList[i].minimumNumberToolsRequired && toolUsedCount < specificCriteriaList[i].minimumNumberToolsRequired) {
                        //criteria.SerialNumber, in case we need to include the SN
                        this.critListMessage += this.lang().CRITERIA_CODE + ": " + specificCriteriaList[i].critCode + ", " +
                            this.lang().DESCRIPTION + ": " + specificCriteriaList[i].critDesc + "\n";
                    }
                }
            }
            if (this.critListMessage && validateToolsEntered) {
                if (validateToolsEntered == "M") {
                    this.warningMessage.set(this.lang().CRITERIA_MINIMUM_TOOLS_WARN);
                    showModal(this.validateToolsWarnModal()?.nativeElement);
                } else if (validateToolsEntered == "P") {
                    this.warningMessage.set(this.lang().CRITERIA_MINIMUM_TOOLS_PREVENT);
                    showModal(this.validateToolsPreventModal()?.nativeElement);
                }
                toolNumberRequiredValid = false;
                isValid = false;
            }
        }

        if (toolNumberRequiredValid) {
            this.reqToolSatisfied(ipToolUsageData, critRequiredTools, specificCriteriaList);
            let unSatisfiedRequiredTools = critRequiredTools.filter(item => item.req_satisfied == false);
            if (unSatisfiedRequiredTools.length > 0) {
                let criteriaCodes = unSatisfiedRequiredTools.map(item => item.critCode).join(", ");
                if (this.domain.ipSetup().toolNumbersEntered == 'P') {
                    let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN");
                    warningMessage = warningMessage.replace("%1%", criteriaCodes);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.domain.ipSetup().toolNumbersEntered == 'M') {
                    let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN");
                    warningMessage = warningMessage.replace("%1%", criteriaCodes);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.completionsClick(true);
                            }
                        });
                }
                isValid = false;
            }
        }
        return isValid;
    }

    reqToolSatisfied(toolUsageData, critRequiredToolsData, specificCriteriaList) {
        this.normalizeAllReqAsset(critRequiredToolsData);
        if (specificCriteriaList.length > 0 && toolUsageData.length > 0 && critRequiredToolsData.length > 0) {
            specificCriteriaList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSN ) && ( item.critType === item2.critType );
                });
                let filteredCritRequiredToolsData = critRequiredToolsData.filter(item2 => {
                    return (item.critCode === item2.critCode) && (item.critSn === item2.critSN) && (item.critRev === item2.critRev) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNum(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    normalizeAllReqAsset(critRequiredToolsData) {
        critRequiredToolsData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum(toolUsageData, critRequiredToolsData) {
        for (let item of toolUsageData) {
            let flag = false;
            for (let item2 of critRequiredToolsData) {
                if (item.critSn == item2.critSn
                    && item.critCode == item2.critCode
                    && item.businessUnit == item2.businessUnit
                    && item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item, critRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element, critRequiredToolsData) {
        for (let item of critRequiredToolsData) {
            if (element.toolFamily != null
                && element.critSn == item.critSn
                && element.critCode == item.critCode
                && element.businessUnit == item.businessUnit
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    completionValidations (fromCreateNc?) {
        var ok = true;
        this.warningMessage.set("");

        // inspector remarks are not currently being brought in
        if ( this.inspectionData.ipTypeObj.reqInspectRemarkAttach == "T" && this.inspectorRemarksAttachSettings().attachmentGrp == 0 ) {
            ok = false;
            this.warningMessage.set(this.lang().REQ_ONE_ATTACHMENT + "\n\n" + this.warningMessage());
        }

        // Check NRC QTY  this is checked by this.checkOpenNc() method
        if ( !fromCreateNc && this.inspectionData.ipTypeObj.prvntCmpltOnNcr == "T" && this.inspectionData.ipRec.qtyMrb > 0) {
            ok = false;
            this.warningMessage.set(this.lang().THE_IN_PROCESS_INSPECTION_CANNOT_BE_COMPLETED + " " + this.lang().QUANTITY_NONCONFORMING_IS_GREATER_THAN_ZERO + "\n\n" + this.warningMessage());
        }

           //Check for missing criteria status
        if ( this.inspectionData.ipTypeObj.statusRequired == "T" ) {
            let criteriaCodes = [];
            for ( let b = 0;b < this.inspectionData.specificCriteriaDTOList.length;b++ ) {
                if ( this.inspectionData.specificCriteriaDTOList[b].operationStatus == null ) {
                    criteriaCodes.push( this.inspectionData.specificCriteriaDTOList[b].critCode );
                }
            }
            if ( criteriaCodes.length > 0 ) {
                this.warningMessage.set(this.lang().CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS.replace( "%1%", criteriaCodes ) + "\n\n" + this.warningMessage());
                ok = false;
            }
        }

        //check for failed criteria without open nc's
        if ( !fromCreateNc && this.inspectionData.ipTypeObj.preventCompleteWoNc == "T" ) {
            let criteriaCodes = [];
            const gridData = this.ipInspectResultGridData();
            for ( let c = 0;c < gridData.length;c++ ) {
                for ( var a = 0;a < this.inspectionData.specificCriteriaDTOList.length;a++ ) {
                    if ( gridData[c].serialNum == this.inspectionData.specificCriteriaDTOList[a].critSN.toString() && this.inspectionData.specificCriteriaDTOList[a].failQty > 0  && (gridData[c].childNcsn == null || gridData[c].childNcsn == 0)) {
                        criteriaCodes.push( this.inspectionData.specificCriteriaDTOList[a].critCode );
                    }
                }
            }
            if ( criteriaCodes.length > 0 ) {
                this.warningMessage.set(this.lang().CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT.replace( "%1%", criteriaCodes ) + "\n\n" + this.warningMessage());
                ok = false;
            }
        }

        //validate Measurement
        if ( !fromCreateNc ) {
            let failedMeasurementCritCodes = this.measurementsValidation(this.inspectionData.specificCriteriaDTOList);
            if ( failedMeasurementCritCodes.length > 0) {
                this.warningMessage.set(this.lang().MEASUREMENT_REQUIRED.replace("%1%", failedMeasurementCritCodes) + "\n\n" + this.warningMessage());
                ok = false;
            }
        }

        //Check for Req Pass Fail Validation
        if ( !fromCreateNc && "P" == this.inspectionData.ipTypeObj.reqPassFail) { //No need to do anything for parameter "M" since we already do this in performPassFailValidation()
            let failedCritCodes = this.requirePassFailValidation(this.inspectionData.specificCriteriaDTOList);
            if (failedCritCodes.size > 0) {
                const failedCodesString = Array.from(failedCritCodes).join(', ');
                this.warningMessage.set(this.lang().PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace("%1%", failedCodesString) + "\n\n" + this.warningMessage());
                ok = false;
            }
        }

        if(!fromCreateNc && this.inspectionData.ipRec.isSerialized == 'T' && this.inspectionData.ipTypeObj.requireSerialMeasurements === "T") {
            let isValid = true;
            for(let i= 0;i < this.specificCriteriaDTOList.length ; i++) {
                if(this.inspectionData.specificCriteriaDTOList[i].measure && isNullOrEmptyZeroAsNotNull(this.inspectionData.specificCriteriaDTOList[i].serialNumber)) {
                    isValid = false;
                    break;
                }
            }
            if(!isValid) {
                this.warningMessage.set(this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA);
                ok = false;
            }
        }
        return ok;
    }

    measurementsValidation(rows: InspectionCriteriaDTO[]) {
        //Suppress required Criteria Measurements when used
        let failedMeasureCriteriaCodes = [];

        for (var i = 0; i < rows.length; i++) {
            if (rows[i].measurementRequired == true) {
                if (rows[i].measure == null) {
                    failedMeasureCriteriaCodes.push(rows[i].critCode);
                }
            }
        }

        return failedMeasureCriteriaCodes;
    }

    checkOpenUnlinkedNc() {

        let params = {
            "workOrder":    this.inspectionData.ipRec.workOrder,
            "ncPartNumber": this.inspectionData.ipRec.partNumber,
            "stepOrder":    this.inspectionData.ipRec.stepOrder,
            "businessUnit": this.userData.businessUnit,
        };

        if ( this.inspectionData.ipTypeObj.checkForOpenNc == 'M' ||
            this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
            this.ipInspectResultService.getNonconformListByWorkorder( params ).subscribe( data => {
                if ( data.message ) {
                    this.warningMessage.set(this.getVariMessage( data.message ));
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncList && data.ncList.length > 0) {
                        let openNcList = data.ncList.filter((record) => record.ncStatus != 'CLS');
                        if (openNcList.length > 0) {
                            let openNcnumberumberList = [];
                            for (let i = 0; i < openNcList.length; i++) {
                                openNcnumberumberList.push(openNcList[i].ncnumber);
                            }
                            if (this.inspectionData.ipTypeObj.checkForOpenNc == 'M' )  {
                                this.warningMessage.set(this.lang().OPEN_NC_EXIST_FOR_INSPECTION_CONTINUE_NO_SERIAL.replace( "%1%", openNcnumberumberList ));
                                this.modalContinue = () => {
                                    this.modalContinue = () => null;
                                    this.modalNo = () => null;
                                    this.continueWithOpenUnlinkedNc();
                                };
                                this.modalNo = this.resetTraceableIpQuantitiesAndActionCode;
                                showModal(this.warningMessageYesNo()?.nativeElement);
                            } else if (this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
                                this.warningMessage.set(this.lang().OPEN_NC_EXIST_FOR_INSPECTION_NO_SERIAL.replace( "%1%", openNcnumberumberList ));
                                showModal(this.ipWarningMessageResult()?.nativeElement);
                                this.resetTraceableIpQuantitiesAndActionCode();
                            } else {
                                this.checkOpenNc();
                            }
                        } else {
                            this.checkOpenNc();
                        }
                    } else {
                        this.checkOpenNc();
                    }
                }
            });
        } else {
            this.inspectionCompletion();
        }
    }

    continueWithOpenUnlinkedNc () {
        hideModal(this.ipWarningMessageResult()?.nativeElement);
        this.checkOpenNc();
    }

    checkOpenNc () {
        //Check for open Nc's

        let serialList = [];
        serialList = this.ipInspectResultGridData().map(item => item.serialNum);

        let params = {
            "partNumber":   this.inspectionData.ipRec.partNumber,
            "serialList": serialList,
            "businessUnit": this.userData.businessUnit
        };

        if ( this.inspectionData.ipTypeObj.checkForOpenNc == 'M' ||
            this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
            this.ipInspectResultService.getNonconformList( params ).subscribe( data => {
                if ( data.message ) {
                    this.warningMessage.set(this.getVariMessage( data.message ));
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.ncList && data.ncList.length > 0 ) {
                        let ncsnList = [];
                        let serialList = [];
                        for ( let i = 0 ; i < data.ncList.length ; i++ ) {
                            if (data.ncList[i].ncStatus != "CLS") {
                                ncsnList.push( data.ncList[i].ncsn );
                                //TODO message indicates serial numbers, but we don't have them in this result set
                            }
                        }
                        for (let i = 0 ; i < data.serialMasterList.length ; i++ ) {
                            serialList.push(data.serialMasterList[i].sn);
                        }
                        serialList = serialList.filter( function( item, index, inputArray ) {
                            return inputArray.indexOf(item) == index;
                        });
                        if (this.domain.locus() == "SFE" && this.domain.externalDomain.currentOperationInfo.operation.allowProWOpennc == 'F' && ncsnList.length > 0) {
                            this.checkSerialsForNcHoldStatus(ncsnList);
                        } else {
                            if (ncsnList.length > 0) {
                                if (this.inspectionData.ipTypeObj.checkForOpenNc == 'M' )  {
                                    this.warningMessage.set(this.lang().OPEN_NC_EXIST_FOR_INSPECTION_CONTINUE.replace( "%1%", ncsnList ).replace( "%2%", serialList ));
                                    this.modalContinue = () => {
                                        this.modalContinue = () => null;
                                        this.modalNo = () => null;
                                        this.continueWithOpenNc();
                                    };
                                    this.modalNo = this.resetTraceableIpQuantitiesAndActionCode;
                                    showModal(this.warningMessageYesNo()?.nativeElement);
                                } else if (this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
                                    this.warningMessage.set(this.lang().OPEN_NC_EXIST_FOR_INSPECTION.replace( "%1%", ncsnList ).replace( "%2%", serialList ));
                                    showModal(this.ipWarningMessageResult()?.nativeElement);
                                    this.resetTraceableIpQuantitiesAndActionCode();
                                } else {
                                    this.inspectionCompletion();
                                }
                            } else {
                                this.inspectionCompletion();
                            }
                        }
                    } else {
                        //check for failed criteria without open nc's for nonTraceable because other check wont catch it
                        if (this.inspectionData.ipRec.qtyMrb > 0 && this.inspectionData.ipTypeObj.preventCompleteWoNc == "T") {
                            this.warningMessage.set(this.lang().CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT_NONTRACE);
                            showModal(this.ipWarningMessageResult()?.nativeElement);
                        } else {
                            this.inspectionCompletion();
                        }
                    }
                }
            } );
        } else {
            this.inspectionCompletion();
        }
    }

    checkSerialsForNcHoldStatus(ncsnList) {
        let params = {
            "operationCode": this.inspectionData.ipRec.operationCode,
            "stepOrder":     this.inspectionData.ipRec.stepOrder,
            "stepOrderSub":  this.inspectionData.ipRec.stepOrderSub,
            "businessUnit":  this.userData.businessUnit,
            "ncsnList":      ncsnList
        };
        this.ipInspectResultService.checkSerialsForNcHoldStatus(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.serialList && data.serialList.length > 0) {
                let index = data.serialList.findIndex(row => row.hold == true);
                if (index < 0) {
                    this.inspectionCompletion();
                } else {
                    let warningMessage = this.lang().ONE_OR_MORE_OPEN_NC_EXIST_IN_INSPECTION;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                let warningMessage = this.getVariMessage("CANNOT_CLOSE_IP_AS_QTY_NC_IS_GREATER_THAN_ZERO");
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                this.resetTraceableIpQuantitiesAndActionCode();
            }
        });
    }

    continueWithOpenNc () {
        hideModal(this.ipWarningMessageResult()?.nativeElement);
        this.inspectionCompletion();
    }

    inspectionCompletion () {
        // check for fai
        if ( "F" == this.inspectionData.ipRec.iptype &&
                "T" == this.domain.inspectDetails().ipTypeObj.firstReceipt &&
                "A" == this.domain.inspectDetails().ipTypeObj.faiProcessType ) {
            let hasFailedCriteria = false;
            for (let result of this.inspectionData.specificCriteriaDTOList) {
                if (result.failQty && result.failQty > 0) {
                    hasFailedCriteria = true;
                }
            }
            // populate data
            this.faiComplete = hasFailedCriteria ? false : true;
            this.faiPartType = "D";
            this.faiFaiType = hasFailedCriteria ? "P" : "F";
            if ( this.inspectionData.ipRec.lotQty == 1 &&
                this.inspectionData.serialList != null &&
                this.inspectionData.serialList.length == 1
            ) {
                this.faiSerialNumber.set(this.inspectionData.serialList[0].serialNum);
            }
            // show modal
            showModal(this.faiCompletionModal()?.nativeElement);
        } else {
            this.submitSpcData().then(() => {
                this.saveCompletion();
            }).catch((err) => {
                let warningMessage = this.lang()[err] ? this.lang()[err] : err;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    submitSpcData() {
        return new Promise((resolve, reject) => {
            this.getSpcSetup().then(success => {
                if (success) {
                    let spcCritSnMap = new Map();
                    let promises = [];
                    for (let result of this.specificCriteriaDTOList) {
                        if (result.spcCritSn && !(!result.measure && result.measure != 0)) {
                            if (!spcCritSnMap.has(result.spcCritSn)) {
                                promises.push(this.initializeSpcSession(result));
                                spcCritSnMap.set(result.spcCritSn, {
                                    "critType": result.critType,
                                    "measures": [result.measure]
                                });
                            } else {
                                spcCritSnMap.get(result.spcCritSn).measures.push(result.measure);
                            }
                        }
                    }
                    Promise.all(promises).then((sessions) => {
                        let sessionMap = new Map();
                        promises = [];
                        for (let session of sessions) {
                            sessionMap.set(session.spcCritSn, session.sessionSn);
                        }
                        let promises1 = [];
                        spcCritSnMap.forEach((data, spcCritSn) => {
                            promises1.push(this.actuallySubmitSpcData(
                                spcCritSn,
                                sessionMap.get(spcCritSn),
                                data.measures,
                                data.critType
                            ));
                        });
                        Promise.all(promises1).then(() => {
                            resolve(true);
                        });
                    }).catch((err) => {
                        reject(err);
                    });
                } else {
                    resolve(true);
                }
            }).catch((err) => {
                reject(err);
            });
        });
    }

    initializeSpcSession(result: InspectionCriteriaDTO) {
        return new Promise((resolve, reject) => {
            let params = {
                "spcSession": {
                    "workOrder":     this.inspectionData.ipRec.workOrder,
                    "operationCode": this.inspectionData.ipRec.operationCode,
                    "partNumber":    this.inspectionData.ipRec.partNumber,
                    "partRevision":  this.inspectionData.ipRec.partRevision,
                    "machine":       'FROMIP',
                    "businessUnit":  this.inspectionData.ipRec.businessUnit,
                    "modLinkSn":     this.inspectionData.ipRec.ipsn,
                    "modLinkFrom":   'IP',
                    "workCenter":    this.inspectionData.ipRec.workCenter,
                },
                "businessUnit": this.inspectionData.ipRec.businessUnit,
                "isNew":        true
            };
            this.ipInspectResultService.saveOrUpdateSpcSession(params).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve({ "spcCritSn": result.spcCritSn, "sessionSn": data.spcSession.sessionSn });
                }
            });
        });
    }

    actuallySubmitSpcData(critSn: number, sessionSn: number, measures: number[], critType: string) {
        return new Promise((resolve, reject) => {
            let params: SpcNumResultsRegisterRequestDTO = {
                "sessionSn":    sessionSn,
                "critSn":       critSn,
                "measures":     measures,
                "critType":     critType,
                "businessUnit": this.inspectionData.ipRec.businessUnit,
            };
            this.ipInspectResultService.registerSpcNumResults(params).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    if (data.results && data.results.length > 0) {
                        for (let result of data.results) {
                            if (result.wecoResult) {
                                let rulesViolated = [];
                                if (result.wecoResult.xbar1OutsideZoneA === 'T' || result.wecoResult.range1OutsideZoneA === 'T') {
                                    rulesViolated.push(this.lang().A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                                }
                                if (result.wecoResult.xbar2Of3SuccInZoneA === 'T' || result.wecoResult.range2Of3SuccInZoneA === 'T') {
                                    rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar4Of5SuccInZoneB === 'T' || result.wecoResult.range4Of5SuccInZoneB === 'T') {
                                    rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar8SuccInZoneC === 'T' || result.wecoResult.range8SuccInZoneC === 'T') {
                                    rulesViolated.push(this.lang().SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar9SuccInZoneC === 'T' || result.wecoResult.range9SuccInZoneC === 'T') {
                                    rulesViolated.push(this.lang().NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar6ConsTrend === 'T' || result.wecoResult.range6ConsTrend === 'T') {
                                    rulesViolated.push(this.lang().SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar14ConsAlt === 'T' || result.wecoResult.range14ConsAlt === 'T') {
                                    rulesViolated.push(this.lang().FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar8ConsNotInZoneC === 'T' || result.wecoResult.range8ConsNotInZoneC === 'T') {
                                    rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                                }
                                if (result.wecoResult.xbar15ConsInZoneC === 'T' || result.wecoResult.range15ConsInZoneC === 'T') {
                                    rulesViolated.push(this.lang().MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                                }
                                let rulesViolatedMessage;
                                if (rulesViolated.length > 0) {
                                    let rulesViolatedText = rulesViolated.join(', ');
                                    if (this.spcSetup.sendIpViolationEmail === 'T' && this.spcSetup.ipEmailRecipient) {
                                        let params_ = {
                                            "loginid":      this.spcSetup.ipEmailRecipient,
                                            "businessUnit": this.userData.businessUnit
                                        };
                                        this.ipInspectResultService.getLoginIdQueryResult(params_).subscribe(data_ => {
                                            if (data_.message) {
                                                reject(data_.message);
                                                return;
                                            } else {
                                                if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                    let item = data_.loginIdList.find(item => item.businessUnit == this.userData.businessUnit);
                                                    let name = '';
                                                    if (item) {
                                                        if (item.firstname) {
                                                            if (item.lastname) {
                                                                name = `${item.firstname} ${item.lastname}`;
                                                            } else {
                                                                name = item.firstname;
                                                            }
                                                        } else if (item.lastname) {
                                                            name = item.lastname;
                                                        }
                                                    }
                                                    if (name) {
                                                        rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER_AND_NAME
                                                            .replace('%1%', rulesViolatedText)
                                                            .replace('%2%', this.spcSetup.ipEmailRecipient)
                                                            .replace('%3%', name);
                                                    } else {
                                                        rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.ipEmailRecipient);
                                                    }
                                                } else {
                                                    rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.ipEmailRecipient);
                                                }
                                                this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                    resolve([]);
                                                });
                                            }
                                        });
                                    } else {
                                        rulesViolatedMessage = this.lang().SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                        this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                            resolve([]);
                                        });
                                    }
                                } else {
                                    resolve([]);
                                }
                            } else {
                                // reject('SPC_NO_CRITERIA');
                                resolve([]);    //Do not prevent from completing inspection if there are invalid SPC criteia out there// TODO: In order to handle invalid spc criteria we need to add validation where we create the SPC session
                            }
                        }
                    } else {
                        resolve([]);
                    }
                }
            })
        });
    }

    getSpcSetup() {
        return new Promise((resolve, reject) => {
            if (this.spcSetup) {
                resolve(true);
            } else {
                let params = { "businessUnit": this.userData.businessUnit };
                this.ipInspectResultService.getSpcSetup(params).subscribe(data => {
                    if (data.message) {
                        reject(data.message);
                    } else if (data.spcSetupList.length > 0) {
                        this.spcSetup = data.spcSetupList[0];
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                })
            }
        });
    }

    faiCompletionCancel () {
        this.saveFai = false;
    }

    async faiCompletionOK (): Promise<void> {
        // validate
        if ( this.faiValidate() ) {
            this.linkedNCExist = false;
            if ( this.faiComplete ) {
                if ( this.domain.inspectDetails() && this.domain.inspectDetails().ipRec && this.domain.inspectDetails().ipRec.ipsn > 0 ) {
                    await this.getLinkedNCCount().then(() => {});
                }
            }

            if (this.linkedNCExist) {
                return;
            }

            hideModal(this.faiCompletionModal()?.nativeElement);
            // save
            this.saveFai = true;
            this.saveCompletion();
        }
    }

    faiValidate () {
        if ( this.isSerialized() ||
                ( this.inspectionData.serialList != null && this.inspectionData.serialList.filter( row => row.serialNum != null).length > 0 ) ) {
            if ( !this.faiSerialNumber() ) {
                this.warningMessage.set(this.lang().ENTER_VALID_SERIAL_NUMBER);
                this.focusId = "faiSerialNumber";
                showModal(this.ipWarningMessageResult()?.nativeElement);
                return false;
            }
        }
        if ( !this.faiPartialReason() ) {
            this.warningMessage.set(this.lang().PLEASE_ENTER_A_REASON_FOR_FULL_PARTIAL_FAI_BEFORE_CONTINUING);
            this.focusId = "faiPartialReason";
            showModal(this.ipWarningMessageResult()?.nativeElement);
            return false;
        }
        return true;
    }

    getLinkedNCCount (): Promise<void> {
        let params: GetTotalNcQtyForLinkedNCRequestDTO = {
            "modLinkFrom":  "IP",
            "modLinkSN":    this.domain.inspectDetails().ipRec.ipsn,
            "businessUnit": this.domain.inspectDetails().ipRec.businessUnit
        };
        return firstValueFrom(this.ipInspectResultService.getLinkedNCCount( params )).then( data =>{
            if ( data.message ) {
                this.warningMessage.set(data.message);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if( data.linkedNcCount > 0 ){
                    this.warningMessage.set(this.lang().FAI_NC_ASSOCIATION);
                    this.focusId = "faiComplete";
                    this.linkedNCExist = true;
                    showModal(this.ipWarningMessageResult()?.nativeElement);
                }
            }
        } );
    }

    saveCompletion () {
        let params: SaveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "isCompleting":        true,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.traceableRecord() ? this.inspectionData.ipRec.qtyAccepted : (this.quantities().qtyAcceptedChanged == 0 ? this.inspectionData.ipRec.qtyAccepted : this.quantities().qtyAcceptedNew),
            "qtyRejected":         this.traceableRecord() ? this.inspectionData.ipRec.qtyScrap : (this.quantities().qtyScrapChanged == 0 ? this.inspectionData.ipRec.qtyScrap : this.quantities().qtyScrapNew),
            "qtyMrb":              this.traceableRecord() ? this.inspectionData.ipRec.qtyMrb : (this.quantities().qtyMrbChanged == 0 ? this.inspectionData.ipRec.qtyMrb : this.quantities().qtyMrbNew),
            //whoModified: ,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrderNumber,
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "remarksUpdated":      this.inspectionData.ipRec.remarksUpdated == true ? true : false,
            "inspectorRemarks":    this.currentInspectorRemarks(),
            "inspectorAttachment": this.inspectionData.ipRec.attachmentGrp,
            "dateInsp":            this.inspectionData.ipRec.dateInsp ? dateToFrmtDateDetailedWithoutAmPm(new Date(this.inspectionData.ipRec.dateInsp)) : null,
            "country":             this.inspectionData.ipRec.country,
            "additionalChanges":   this.inspectionData.ipRec.additionalChanges,
            "fromSFE":             this.domain.locus() == "SFE"
        };
        if ( this.saveFai ) {
            params.faiComplete = this.faiComplete ? "T" : "F";
            params.faiPartType = this.faiPartType;
            params.faiFaiType = this.faiFaiType;
            params.faiSerialNum = this.faiSerialNumber();
            params.faiOrgCode = this.faiSupplierCode;
            params.faiPoNumber = this.faiPONumber;
            params.faiReason = this.faiPartialReason();
        }

        this.ipInspectResultService.ipInspectionSave( params ).subscribe( data => {
            if ( data.message ) {
                this.handleValidationErrors( data.message );
                showModal(this.ipWarningMessageResult()?.nativeElement);
            } else {
                this.updateDmWhereUsedList();
                this.quantities.set({
                    openQuantity: 0,
                    qtyAcceptedChanged: 0,
                    qtyScrapChanged: 0,
                    qtyMrbChanged: 0,
                    qtyAcceptedNew: 0,
                    qtyScrapNew: 0,
                    qtyMrbNew: 0
                });
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                if (data && data.allOpStepsCompleted && isNullOrEmpty(data.woCloseVerificationMsg)) {
                    this.tipSharedService.appDomain.dispatchEvent("TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER");
                }

                let woCloseVerificationMsgPromise: any = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data && !isNullOrEmpty(data.woCloseVerificationMsg)) {
                    woCloseVerificationMsgPromise = this.messageDialogBoxService.show(data.woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                woCloseVerificationMsgPromise.then(modalCloseAction => {
                    this.getUserPreference().then(() => {
                        if (this.domain.locus() == "SFE") {
                            if (this.ClockOffCompletingSFEOP) {
                                this.domain.externalDomain.offClockOffWarn = true;
                                this.domain.tipSfeClockComponent.loadComponent().then(element => {
                                    element.runClockOff(this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
                                        this.domain.externalDomain.offClockOffWarn = false;
                                        if ( result.clockedOff ) {
                                            this.getFinalClockState();
                                        }
                                    });
                                });
                            }
                            if (data.operationStepComplete != true) {
                                this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                            } else {
                                this.tipSharedService.appDomain.dispatchEvent("REFRESH_CURRENT_DATA");
                            }
                        }
                    });
                });
                //need to add in flag for operation not being complete
                if (this.domain.locus() != "SFE" || data.operationStepComplete != true) {
                    this.getData();
                }
            }
        } );
    }

    getFinalClockState() {
        let self = this;
        this.clockStatePromise = this.ipInspectResultService.getSfeClockState().subscribe(data => {
            if (data.message) {
                this.warningMessage.set(this.getVariMessage(data.message));
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage.set(this.getVariMessage( message ));
        } else {
            this.warningMessage.set('');
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";

            Object.keys( errors ).forEach( key => {
                ekey = errors[key][1];
                str = this.lang()[ekey];
                errorMsg += ( str.replace( "%1%", key ) + '\n' );
            } );
            this.warningMessage.set(errorMsg);
        }
    }

    updateNewAcceptedQuantity () {
        if ( isNaN( this.quantities().qtyAcceptedChanged ) ) {
            this.quantities.update(q => ({...q, qtyAcceptedChanged: 0, qtyAcceptedNew: 0}));
        } else {
            const qtyAcceptedChanged = parseInt(this.quantities().qtyAcceptedChanged.toString());
            if ((this.domain.inspectDetails().ipRec.qtyAccepted + qtyAcceptedChanged) < 0) {
               this.warningMessage.set(this.lang().NEW_LESS_THEN_ZERO);
               this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
               this.quantities.update(q => ({...q, qtyAcceptedChanged: 0}));
           } else if ( this.currentSetQuantity() <= this.domain.inspectDetails().ipRec.lotQty ) {
               this.quantities.update(q => ({...q, qtyAcceptedChanged, qtyAcceptedNew: qtyAcceptedChanged + this.domain.inspectDetails().ipRec.qtyAccepted}));
           } else {
               this.warningMessage.set(this.lang().NEW_GREATER_THAN_OPEN);
               this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
               this.quantities.update(q => ({...q, qtyAcceptedChanged: 0}));
           }
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    updateNewScrappedQuantity () {
        if ( isNaN( this.quantities().qtyScrapChanged )) {
            this.quantities.update(q => ({...q, qtyScrapChanged: 0, qtyScrapNew: 0}));
        } else {
            const qtyScrapChanged = parseInt(this.quantities().qtyScrapChanged.toString());
            if ((this.domain.inspectDetails().ipRec.qtyScrap + qtyScrapChanged) < 0) {
                this.warningMessage.set(this.lang().NEW_LESS_THEN_ZERO);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.quantities.update(q => ({...q, qtyAcceptedChanged: 0}));
            } else if ( this.currentSetQuantity() <= this.domain.inspectDetails().ipRec.lotQty ) {
                this.quantities.update(q => ({...q, qtyScrapChanged, qtyScrapNew: qtyScrapChanged + this.domain.inspectDetails().ipRec.qtyScrap}));
            } else {
                this.warningMessage.set(this.lang().NEW_GREATER_THAN_OPEN);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.quantities.update(q => ({...q, qtyScrapChanged: 0}));
            }
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    updateNewNonconformQuantity () {
        if ( isNaN( this.quantities().qtyMrbChanged )) {
            this.quantities.update(q => ({...q, qtyMrbChanged: 0, qtyMrbNew: 0}));
        } else {
            const qtyMrbChanged = parseInt(this.quantities().qtyMrbChanged.toString());
            if ((this.domain.inspectDetails().ipRec.qtyMrb + qtyMrbChanged) < 0) {
                this.warningMessage.set(this.lang().NEW_LESS_THEN_ZERO);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.quantities.update(q => ({...q, qtyAcceptedChanged: 0}));
            } else if ( this.currentSetQuantity() <= this.domain.inspectDetails().ipRec.lotQty ) {
                this.quantities.update(q => ({...q, qtyMrbChanged, qtyMrbNew: qtyMrbChanged + this.domain.inspectDetails().ipRec.qtyMrb}));
            } else {
                this.warningMessage.set(this.lang().NEW_GREATER_THAN_OPEN);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.quantities.update(q => ({...q, qtyMrbChanged: 0}));
            }
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    currentSetQuantity () {
        const qtyAcceptedChanged = parseInt(this.quantities().qtyAcceptedChanged.toString());
        const qtyScrapChanged = parseInt(this.quantities().qtyScrapChanged.toString());
        const qtyMrbChanged = parseInt(this.quantities().qtyMrbChanged.toString());
        return ( qtyAcceptedChanged + qtyScrapChanged
            + qtyMrbChanged + this.domain.inspectDetails().ipRec.qtyAccepted
            + this.domain.inspectDetails().ipRec.qtyScrap + this.domain.inspectDetails().ipRec.qtyMrb );
    }

    updateFormFields () {
        //TODO, calculate all rows to populate values properly
    }

    actionOnTraceable(action: string, varName: string) {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows: SerialDTO[] = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.quantity;
                this.domain.inspectDetails.update(details => {
                    if (details?.ipRec) {
                        details.ipRec[varName] += qty;
                    }
                    return details;
                });
                this.calculateOpenQuantity();
                //this.domain.inspectDetails().ipRec.openQuantity -= qty;
            }
            setTimeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.mrpStatus = action;
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    setTimeout(() => {
                        dataGrid.selectRows(selectedRows[0] as any[], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            this.domain.setFlagChange(true);

            this.dataModified();
            this.setHasChanged();
        }
    }

    openTraceable() {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.quantity;
                this.decrementQtyBasedOnAction(selectedRow.mrpStatus, qty);
                this.calculateOpenQuantity();
                //this.domain.inspectDetails().ipRec.openQuantity += qty;
            }
            setTimeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.mrpStatus = 'O';
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    setTimeout(() => {
                        dataGrid.selectRows(selectedRows[0], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            this.dataModified();
            this.setHasChanged();
        }
    }

    decrementQtyBasedOnAction(action, qty) {
        switch (action) {
            case 'A':
                this.domain.inspectDetails().ipRec.qtyAccepted -= qty;
                break;
            case 'N':
                this.domain.inspectDetails().ipRec.qtyMrb -= qty;
                break;
            case 'S':
                this.domain.inspectDetails().ipRec.qtyScrap -= qty;
                break;
            default:
                break;
        }
    }

    getTotalNcQtyForLinkedNC () {
        if ( this.domain.inspectDetails() && this.domain.inspectDetails().ipRec && this.domain.inspectDetails().ipRec.ipsn > 0 ) {
            let params = {
                "modLinkFrom":  "IP",
                "modLinkSN":    this.domain.inspectDetails().ipRec.ipsn,
                "businessUnit": this.domain.inspectDetails().ipRec.businessUnit
            };

            this.ipInspectResultService.getTotalNcQtyForLinkedNC( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.totalNcQtyInLinkedNC = data.totalNcQty;
                    this.createNcEnableDisable();
                }
            } );
        }
    }
    completeInspection () {
        this.critListMessage = "";
        this.warnMessage = "";
        let validateToolsEntered = this.domain.ipSetup().toolNumbersEntered ? this.domain.ipSetup().toolNumbersEntered : null;
        for (let criteria of this.specificCriteriaDTOList ) {
            if ( criteria.toolNumbersRequired == "T" ) {
                let toolCount = 0;
                for ( let ipToolUsage of this.inspectionData.ipToolUsageData ) {
                    if ( ipToolUsage.critSn == criteria.critSN ) {
                        toolCount++;
                    }
                }
                if ( criteria.minimumNumberToolsRequired && toolCount < criteria.minimumNumberToolsRequired ) {
                    //criteria.SerialNumber, in case we need to include the SN
                    this.critListMessage += this.lang().CRITERIA_CODE + ": " + criteria.critCode + ", " +
                                            this.lang().DESCRIPTION + ": " + criteria.critDesc + "\n";
                }
            }
        }
        if ( this.critListMessage && validateToolsEntered ) {
            if ( validateToolsEntered == "M" ) {
                this.warnMessage = this.lang().CRITERIA_MINIMUM_TOOLS_WARN;
                showModal(this.validateToolsWarnModal()?.nativeElement);
            } else if ( validateToolsEntered == "P" ) {
                this.warnMessage = this.lang().CRITERIA_MINIMUM_TOOLS_PREVENT;
                showModal(this.validateToolsPreventModal()?.nativeElement);
            } else {
                this.saveInspectionRecord(); // change this to the function that records the completed inspection
            }
        } else {
            this.saveInspectionRecord(); //change this to the function that records the completed inspection
        }
    }

    saveIpRecord() {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        if ( dataGrid ) {
            dataGrid.saveEditData().then( () => {
                this.saveInspectionRecord();
            });
        } else {
            this.saveInspectionRecord();
        }
    }

    saveInspectionRecord () {
        let params: SaveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "isCompleting":        false,
            "isSaving":            true,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.traceableRecord() ? this.inspectionData.ipRec.qtyAccepted : (this.quantities().qtyAcceptedChanged == 0 ? this.inspectionData.ipRec.qtyAccepted : this.quantities().qtyAcceptedNew),
            "qtyRejected":         this.traceableRecord() ? this.inspectionData.ipRec.qtyScrap : (this.quantities().qtyScrapChanged == 0 ? this.inspectionData.ipRec.qtyScrap : this.quantities().qtyScrapNew),
            "qtyMrb":              this.traceableRecord() ? this.inspectionData.ipRec.qtyMrb : (this.quantities().qtyMrbChanged == 0 ? this.inspectionData.ipRec.qtyMrb : this.quantities().qtyMrbNew),
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrderNumber,
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "remarksUpdated":      this.inspectionData.ipRec.remarksUpdated == true ? true : false,
            "inspectorRemarks":    this.currentInspectorRemarks(),
            "inspectorAttachment": this.inspectionData.ipRec.attachmentGrp,
            "dateInsp":            this.inspectionData.ipRec.dateInsp ? dateToFrmtDateDetailedWithoutAmPm(this.inspectionData.ipRec.dateInsp) : null,
            "country":             this.inspectionData.ipRec.country,
            "additionalChanges":   this.inspectionData.ipRec.additionalChanges
        };
        if (this.inspByFlag) {
            params.inspBy = this.inspectionData.ipRec.inspBy;
            this.inspByFlag = false;
        }
        if ( this.saveFai ) {
            params.faiComplete = this.faiComplete ? "T" : "F";
            params.faiPartType = this.faiPartType;
            params.faiFaiType = this.faiFaiType;
            params.faiSerialNum = this.faiSerialNumber();
            params.faiOrgCode = this.faiSupplierCode;
            params.faiPoNumber = this.faiPONumber;
            params.faiReason = this.faiPartialReason();
        }

        if(this.domain.editClosedComment) {
            params.editClosedComment = lodash.cloneDeep(this.domain.editClosedComment);
            this.domain.editClosedComment = "";
        }

        this.ipInspectResultService.ipInspectionSave( params ).subscribe( data => {
            if ( data.message ) {
                this.handleValidationErrors( data.message );
                showModal(this.ipWarningMessageResult()?.nativeElement);
            } else {
                this.updateDmWhereUsedList();
                this.quantities.set({
                    openQuantity: 0,
                    qtyAcceptedChanged: 0,
                    qtyScrapChanged: 0,
                    qtyMrbChanged: 0,
                    qtyAcceptedNew: 0,
                    qtyScrapNew: 0,
                    qtyMrbNew: 0
                });
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                this.serialUpdated = false;
                this.getData();
            }
        } );
    }
    createNcEnableDisable () {
        this.isCreateNcDisable.set(false);
        if ( this.domain.ncPwAdmin.allowDocumentCreation == "F" || !this.domain.inspectDetails().ipRec.qtyMrb || this.domain.inspectDetails().ipRec.qtyMrb <= 0
            || ( this.domain.inspectDetails().ipRec.qtyMrb <= this.totalNcQtyInLinkedNC ) || this.domain.inspectDetails().ipTypeObj.usingNcTrace == "F" ) {
            this.isCreateNcDisable.set(true);
        }
    }

    printLabel () {
        if ( this.domain.inspectDetails().ipTypeObj.labelPrompt === "T" ) {
            this.messageDialogBoxService.show("PRINT_A_LABEL", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
                        this.doDownload();
                    } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
                        //this.messageDialogBoxService.show("NO_LABELS_DEFINED", this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.doLabelDownload();
                    } else {
                        this.saveLabelData();
                    }
                }
            });
        } else {
            if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
                this.doDownload();
            } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
                this.doLabelDownload();
            } else {
                this.saveLabelData();
            }
        }
    }

    doDownload () {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent()?.downloadFileFromServer({method: "POST",
            name: 'ip/downloadCSV',
            fields: { 'data': JSON.stringify(this.prepParamsForReport()) }});
        });
    }

    doLabelDownload() {
        this.tipDownloadFileComponent()?.downloadFileFromServer({method: "PUT", name: 'ip/downloadPDFlabel', fields: this.prepParamsForLabel()});
    }

    saveLabelData() {
        let ipInspectCSVData = this.prepParamsForReport();
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "ipInspectCSVData": ipInspectCSVData
        };

        this.ipInspectResultService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.lang().IP_INSP_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForLabel() {
        // TODO: Nasif - DTO
        let params: any = {};
        params.workOrder = this.inspectionData.ipRec.workOrder;
        params.partNumber = this.inspectionData.ipRec.partNumber;
        params.partRevision = this.inspectionData.ipRec.partRevision;
        params.businessUnit = this.inspectionData.ipRec.businessUnit;
        params.qtyAccept = this.inspectionData.ipRec.qtyAccepted;
        params.qtyLot = this.inspectionData.ipRec.lotQty;
        params.project = this.inspectionData.ipRec.project;
        params.inspectDate = dateToFrmtDateDetailedWithoutAmPm(this.inspectionData.ipRec.dateInsp);
        params.inspectBy = this.inspectionData.ipRec.inspBy;
        return params;
    }

    prepParamsForReport () {
        return {
            "workOrder":     this.inspectionData.ipRec.workOrder,
            "partNumber":    this.inspectionData.ipRec.partNumber,
            "partDesc":      this.inspectionData.ipRec.partDesc,
            "lotQty":        this.inspectionData.ipRec.lotQty,
            "qtyAccepted":   this.inspectionData.ipRec.qtyAccepted,
            "loginId":       this.userData.loginId,
            "remarks":       this.currentInspectorRemarks(),
            "etiHours":      "",
            "modifications": "",
            "serialList":    this.inspectionData.serialList.map( entry => {
                return {
                    "serialNumber":    entry.serialNum,
                    "childNcsn":       entry.childNcsn,
                    "childNcsnStatus": entry.childNcsnStatus
                };
            } )
        };
    }

    getAvailableNcCriteria () {
        this.ncExists = false;
        let failedCriteriaTemp: ExtendedInspectionCriteriaDTO[] = [];
        this.failedCriteria = [];
        //Create list of all failed criteria not already used in a NC.
        if (!this.specificCriteriaDTOList) {
            return;
        }
        let critList = this.specificCriteriaDTOList.filter( (c: InspectionCriteriaDTO) => {
            let serialAvailable = false;
            //JPC 4/7/16 ID#31949 if serialized then find the criteria's serial number in seriallist
            if ( this.traceableRecord() ) {
                //if the serial number doesn't have a childncsn then the criteria can be used for nc generation.
                let childNcsn = 0;
                let found = false;
                for ( let i = 0; i < this.serialList.length && !found; i++ ) {
                    if ( this.serialList[i].serialNum === c.serialNumber ) {
                        found = true;
                        childNcsn = this.serialList[i].childNcsn;
                        if (childNcsn == null) {
                            childNcsn = 0;
                        }
                    }
                }
                serialAvailable = childNcsn <= 0 ;
            }
            //set ncExists parameter to true if there is a NC associated to the criteria
            if ( c.childNcsn > 0 ) {
                this.ncExists = true;
            }
            let criteriaHasNoChildNcsn = lodash.isUndefined( c.childNcsn ) || c.childNcsn == null || c.childNcsn <= 0;
            //return c.defectCode && c.failQty > 0 && ( criteriaHasNoChildNcsn || serialAvailable ) && !c.failed; //JPC 4/6/16 ID#31949
            if (c.failQty > 0 && (criteriaHasNoChildNcsn || serialAvailable)
                && (c.isMeasurementFailed || (c.measurementType == 'A' && c.attribute == 'FAIL'))) {
                failedCriteriaTemp.push(c);
            }
        } );
        //this.failedCritList = critList;
        let prevCrit = {};
        //Only one row per criteria.  So only unique serialNumber, critCode, critSN, and critType combinations.
        failedCriteriaTemp.forEach( (c: ExtendedInspectionCriteriaDTO) => {
            let crit = {
                "critCode":   c.critCode,
                "critSN":     c.critSN,
                "critType":   c.critType,
                "critSerial": c.serialNumber
            };
            let diff = !lodash.isEqual( crit, prevCrit );
            if ( diff ) {
                prevCrit = crit;
                c.consumed = false; //Mark criteria as not yet used in a NC.
                this.failedCriteria.push( c );
            }
        } );
    }

    createNCFromIP () {
        if (this.domain.inspectDetails() &&
            this.domain.inspectDetails().ipTypeObj) {

            const warnParam = this.domain.inspectDetails().ipTypeObj.warnIpCantComplete;

            // N = No validation/warning required
            if (warnParam === 'N') {
                this.continueNcCreate();
                return;
            }

            // Do not remove flag from this.completionValidations call
            if (!this.completionValidations(true)) {
                const validationFailures = this.formatValidationFailuresAsList(this.warningMessage());

                // M = Mandatory validation with Yes/No prompt
                if (warnParam === 'M') {
                    const confirmMessage = validationFailures + "\n\n" + this.lang().DO_YOU_WISH_TO_CONTINUE;

                    this.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
                        if (result === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.continueNcCreate();
                        }
                        // Selecting 'No' cancels NC creation (no action needed)
                    });
                }
                // P = Prevent validation with OK prompt (existing functionality)
                else if (warnParam === 'P') {
                    const warningMessage = this.lang().IP_NONCONFORMANCE_CAN_NOT_BE_GENERATED + "\n\n" + validationFailures;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        return; // Selecting 'Ok' cancels NC creation
                    });
                }
            } else {
                this.continueNcCreate();
            }
        } else {
            this.continueNcCreate();
        }
    }

    formatValidationFailuresAsList(warningMessage: string): string {
        if (!warningMessage || warningMessage.trim() === '') {
            return '';
        }

        // Split the warning message by double newlines to get individual failures
        const failures = warningMessage.split('\n\n').filter(msg => msg.trim() !== '');

        // Format as a bulleted list
        let formattedList = 'Validation Failures:\n';
        failures.forEach((failure, index) => {
            formattedList += `• ${failure.trim()}\n`;
        });

        return formattedList;
    }

    continueNcCreate() {
        // Reset state from any previous NC creation cycle before starting a new one.
        this.processMode = null;
        this.ncNumber = null;
        this.ncsn = null;
        this.ncStatus = null;
        this.getAvailableNcCriteria();
        if ( this.failedCriteria.length > 0 ) {
            if ( this.traceableRecord() && this.serialList.length === 1 ) {
                this.ipInspectResultService.getOpenNcData( this.domain.inspectDetails().ipRec.workOrder, this.serialList[0].serialNum, this.domain.inspectDetails().ipRec.businessUnit ).subscribe( result => {
                    if ( result.nonconformanceList && result.nonconformanceList.length > 0 && this.domain.ncPwAdmin.allowLinkIpToNc == "T" ) {
                        this.openNcList.set(result.nonconformanceList);
                        this.promptForNcCreation( "save" );
                    } else {
                        setTimeout( () => {
                            this.openIpNcCriteriaSelect( "save", null, null, null, "save" );
                        }, 250 );
                    }
                } );
            } else {
                setTimeout( () => {
                    this.openIpNcCriteriaSelect( "save", null, null, null, "save" );
                }, 250 );
            }
        } else {
            this.messageDialogBoxService.show("NO_FAILED_CRITERIA", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    promptForNcCreation ( saveMode ) {
        this.createNcPromptGridConfiguration.set(this.getCreateNcPromptGridConfiguration());
        this.saveMode = saveMode;
        showModal(this.createNcPrompt()?.nativeElement);
    }

    getCreateNcPromptGridConfiguration () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.createNcPromptGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getCreateNcPromptGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        return gridConfig;
    }

    // if the user clicks the add to existing button on the promptForNcCreation popup,
    //get the NC data for the selected row and opent the ipnccriteriaselect screen in update mode
    addToExistingNc () {
        let dataGrid = this.createNcPromptGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        let currentRow = rows[0];
        if ( currentRow ) {
            hideModal(this.createNcPrompt()?.nativeElement);
            setTimeout( () => {
                this.openIpNcCriteriaSelect( "update", currentRow.ncStatus, currentRow.ncnumber, currentRow.ncsn, this.saveMode );
            }, 250 );
        } else {
            this.warningMessage.set("Cannot add to existing NC.  A Nonconformance record was not selected.");
            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    //When there are existing NCs give the user a choice to create a standalone instead of adding defects to an existing NC.
    createNewNC () {
        hideModal(this.createNcPrompt()?.nativeElement);
        setTimeout( () => {
            this.openIpNcCriteriaSelect( "save", null, null, null, this.saveMode );
        }, 250 );
    }

    //Added the parameters - processMode (can be save or update - update indicates we want to update an existing NC),
    //ncStatus is the status of the NC we want to update, ncNumber is the number of the NC we want to update, and saveMode
    //is used to indicate if we are saving the inspection or trying to complete the inspection.
    openIpNcCriteriaSelect ( processMode, ncStatus: string, ncNumber: string, ncsn: number, saveMode: string ) {
        this.ncStatus = ncStatus;
        this.ncNumber = ncNumber;
        this.processMode = processMode;
        this.ncsn = ncsn;
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        let selectedSerialNumber = selectedRows.map(row => row.serialNum);
        //If we are looping back from NC Create, exculde NCs already used.
        let unUsed = this.failedCriteria.filter( row =>{
            return row.consumed === false;
        } );

        this.criteriaSelectGridData.set(unUsed);
        if ( this.traceableRecord() && this.criteriaSelectGridData() && this.criteriaSelectGridData().length > 1 ) {
            showModal(this.ipCriteriaSelectModal()?.nativeElement);
            this.selectCriteriaGridConfig.set(this.getSelectCriteriaGridConfig());
            setTimeout( () => {
                this.selectCriteriaGrid()?.getGridInstance().refresh();
            }
                , 2000 );
        }

        // const param = {
        //     ipDetailEntryStateParameters: this.entryStateParameters,
        //     saveInspectionRowRequestDTO: null,
        //     failedCriteria: this.failedCriteria,
        //     ipRecordData: {
        //         operationCode: this.data.operation,
        //         stepOrder: this.data.stepOrder,
        //         stepOrderSub: this.data.subStepOrder,
        //         serialList: this.data.serialList,
        //         isSerialized: this.isSerialized,
        //         lotQty: this.data.lotQty,
        //         businessUnit: this.data.businessUnit,
        //         loginId: this.data.loginId,
        //         ipsn: this.data.ipsn,
        //         factoryCode: this.data.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
        //         location: this.data.location,
        //         programCode: this.data.programCode,
        //         workCenter: this.data.workCenter,
        //         contract: this.data.contract,
        //         commRefNum: this.data.commRefNum,
        //         project: this.data.project,
        //         partCriticalityCode: this.data.partCriticalityCode,
        //         drawingRev: this.data.drawingRev,
        //         ipSetup: {    //JPC 4/4/16 ID#32281 make sure it picks up the correct memo.
        //             reqCritApproval: this.data.ipSetup.reqCritApproval
        //         },
        //         ipTypeObj: {
        //             critRmrkToNc: this.data.ipTypeObj.critRmrkToNc,
        //             critInstToNc: this.data.ipTypeObj.critInstToNc,
        //             critInstHeaderToNc: this.data.ipTypeObj.critInstHeaderToNc,
        //             critRmrkHeaderToNc: this.data.ipTypeObj.critRmrkHeaderToNc
        //         }
        //     },
        //     measurementRows: this.failedCritList,
        //     allCriteriaUsed: false,
        //     //mwi 6/8/2016 #31965 - used in the nc create screens to determine if we can complete the inspection
        //     //we do not want to complete the inspection if we have not processed all of the criteria
        //     allCriteriaProcessed: critList.length == 0,
        //     //mwi 6/6/2016 - added new parameters for use in ipnccriteriaselect
        //     processMode: processMode,
        //     ncStatus: ncStatus,
        //     ncNumber: ncNumber,
        //     saveMode: saveMode
        // }

        this.allCriteriaUsed = false;
        if ( !this.traceableRecord() ) { //For Non-serialized W/O all criteria are used to generate the NC.
            this.allCriteriaUsed = true;
            this.selectedCriteria = lodash.merge( [], this.criteriaSelectGridData() );
            this.addToExistingNcOrCreateNC();
        } else {
            if ( this.criteriaSelectGridData() && this.criteriaSelectGridData().length == 1 ) {
                this.addToExistingNcOrCreateNC();
            } else {
                //JPC 3/14/16 ID#32159 Had to use this timeout solution with dxdatagrid version 15.2.5 and 15.2.7. With 15.2.4 the onInitialized event was used.
                setTimeout( ()=>{
                    this.selectCriteriaGrid()?.getGridInstance().selectAll();
                }, 250 );
            }
        }
    }

    getSelectCriteriaGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectCriteriaGridContainer); //Load default config from Grid Component

        gridConfig.columns = this.ipInspectResultService.getSelectCriteriaGridColumns( this.lang(), this.traceableRecord() );
        gridConfig.columnAutoWidth = true;
        gridConfig.allowColumnResizing = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 400;
        gridConfig.onSelectionChanged = ( e ) => {
            this.hasSelected = e.selectedRowsData.length > 0;
            // Bug fix 2523978: Disable auto-selection of related criteria/serials
            // to allow individual selection of defect codes for separate NC creation
            // this.selectAllRelated( e );
        };
        return gridConfig;
    }

    selectAllRelated ( e: SelectionChangedEvent ) { //JPC 4/7/16 ID#31949 select all criteria and serials related to the currently selected or deselected.
        let keyList = [];
        //Create a list of keys and tracked if used in the relation.
        this.criteriaSelectGridData().forEach( row =>{
            row.marked = false;
            keyList.push( row );
        } );
        if ( e.currentSelectedRowKeys.length > 0 ) {
            this.searchRelations( keyList, e.currentSelectedRowKeys );
            let keys = [];
            keyList.filter( row => {
                if ( row.marked ) {
                    keys.push( row );
                }
            } );
            this.selectCriteriaGrid()?.getGridInstance().selectRows( keys, true );
        } else {
            this.searchRelations( keyList, e.currentDeselectedRowKeys );
            let keys = [];
            keyList.filter( row => {
                if ( row.marked ) {
                    keys.push( row );
                }
            } );
            this.selectCriteriaGrid()?.getGridInstance().deselectRows( keys );
        }
    }

    searchRelations ( keyList, snList ) { //JPC 4/7/16 ID#31949 recurse through all relations.
        let allDone = true;
        let critList = [];
        snList.forEach( sn =>{
            keyList.forEach( row =>{
                if ( !row.marked && row.serialNumber === sn.serialNumber ) {
                    critList.push( row.critCode );
                    row.marked = true;
                    allDone = false;
                }
            } );
        } );
        snList = [];
        if ( !allDone ) {
            allDone = true;
            critList.forEach( critCode =>{
                keyList.forEach( row =>{
                    if ( !row.marked && row.critCode === critCode ) {
                        snList.push( row );
                        row.marked = true;
                        allDone = false;
                    }
                } );
            } );
        }
        if ( !allDone ) {
            this.searchRelations( keyList, snList );
        }
    }

    addToExistingNcOrCreateNC () {
        if ( this.processMode == "save" ) {
            this.getNcTypeListForNCCreation();
        } else {
            if ( this.traceableRecord() ) {
                this.onclickCreateNC();
            } else {
                this.generateNC();
            }
        }
    }

    ncTypeSelectClickOk () {
        hideModal(this.ncTypeSelectModal().nativeElement)
        if ( this.traceableRecord() ) {
            this.onclickCreateNC();
        } else {
            this.generateNC();
        }
    }

    getNcTypeListForNCCreation () {
        hideModal(this.ipCriteriaSelectModal()?.nativeElement);
        this.ncTypeListGridConfig.set(this.getNcTypeListGridConfigs());
        let typeSrClass = this.domain.isShopFloorIP() ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = "IP"; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

        this.ipInspectResultService.getNcTypeList( modLinkFrom, typeSrClass )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    // TODO: Verify warning message
                    showModal(this.ncTypeSelectModal()?.nativeElement);
                } else {
                    if ( data.ncTypeList ) {
                        this.ncTypeListGridData.set(data.ncTypeList);
                        if (this.domain.isShopFloorIP()) {
                            this.ncTypeListGridData.update(list => list.filter(function(obj) {
                                if (obj.appliesToSfeIp == 'T') {
                                    return obj;
                                }
                            }));
                        }
                        if ( data.ncTypeList.length > 1 || data.ncTypeList.length == 0 ) {
                            showModal(this.ncTypeSelectModal()?.nativeElement);
                        } else if ( data.ncTypeList.length == 1 ) {
                            this.selectedNcType = this.ncTypeListGridData()[0];
                            this.ncTypeSelectClickOk();
                        }
                    } else {
                        this.ncTypeListGridData.set([]);
                        showModal(this.ncTypeSelectModal()?.nativeElement);
                    }
                }
            } );
    }

    getNcTypeListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeListGridContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getNcTypeListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            var dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.ncTypeSelectClickOk();
            }
        };
        gridConfig.onKeyDown = ( e: KeyDownEvent ) => {
            switch ( e.event.code ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectClickOk();
                    break;
                case "Escape":
                    e.handled = true;
                    hideModal(this.ncTypeSelectModal()?.nativeElement);
                    break;
            }
        };
        return gridConfig;
    }

    onclickCreateNC () {
        if ( this.ncTypeListGridData().length > 0) {
            let ncTypes = this.ncTypeGrid()?.getGridInstance().getSelectedRowKeys();
            if (ncTypes && ncTypes.length) {
                this.selectedNcType = ncTypes[0];
            }
        }
        let selectedKeys = [];
        if ( this.criteriaSelectGridData() && this.criteriaSelectGridData().length == 1 ) {
            selectedKeys = this.criteriaSelectGridData();
        } else {
            selectedKeys = this.selectCriteriaGrid()?.getGridInstance().getSelectedRowKeys();
        }
        if ( selectedKeys.length > 0 ) {
            //Get the rest of the criteria rows from the serial key.
            this.selectedCriteria = [];
            let crits = [];
            selectedKeys.forEach( key =>{
                if ( this.traceableRecord() ) {
                    crits = this.criteriaSelectGridData().filter( row =>{
                        if ( row.serialNumber == key.serialNumber ) {
                            row.consumed = true;
                        }
                        return row.serialNumber === key.serialNumber;
                    } );
                } else {
                    crits = this.criteriaSelectGridData().filter( row =>{
                        if ( row.critCode === key.critCode ) {
                            row.consumed = true;
                        }
                        return row.critCode === key.critCode;
                    } );
                }
                if ( lodash.isArray( crits ) ) {
                    this.selectedCriteria = this.selectedCriteria.concat( crits );
                } else {
                    this.selectedCriteria.push( crits );
                }
            } );
            //Has the user selected all the criteria?
            this.allCriteriaUsed = this.criteriaSelectGridData().every( row => {
                return row.consumed === true;
            } );
            this.generateNC();
        }
    }

    generateNC () {
        if ( this.ncTypeListGridData().length > 0) {
            let ncTypes = this.ncTypeGrid()?.getGridInstance().getSelectedRowKeys();
            if (ncTypes && ncTypes.length) {
                this.selectedNcType = ncTypes[0];
            }
        }
        //Get each criteria as a NC Defect letter. Serialized may have multiple rows per criteria/defect
        let prevCrit = {};
        var uniqueCriteriaList: ExtendedInspectionCriteriaDTO[] = [];
        //JPC 4/8/16 ID#31949 Sort criteria by critCode, critSn, and critType so finding unique list works.
        this.sortSelectedByCriteria();
        this.selectedCriteria.forEach( row => {
            var crit = {
                "critCode": row.critCode,
                "critSN":   row.critSN,
                "critType": row.critType
            };
            var diff = !lodash.isEqual( crit, prevCrit );
            if ( diff ) {
                prevCrit = crit;
                var currentCriteria = this.selectedCriteria.filter( r =>{
                    return ( r.critCode === row.critCode ) && ( r.critSN === row.critSN ) && ( r.critType === row.critType ) && ( r.serialNumber );
                } );
                var serials = [];
                if ( this.traceableRecord() ) {
                    currentCriteria.forEach( r =>{
                        serials.push( r.serialNumber );
                    } );
                    serials = lodash.uniq( serials );
                }
                row.serials = serials;
                uniqueCriteriaList.push( row );
            }
        } );
        if ( this.inspectionData.ipTypeObj.critInstToNc === 'T' ) {
            let insturctionsListRequest: any = {};
            insturctionsListRequest.instructions = [];

            //Build the request for each row.  Only one call to the server for all the Instruction memo text.
            uniqueCriteriaList.forEach( row =>{
                if ( row.instructionsMTSN != null && row.instructionsMTSN > 0 ) {
                    let instructionParams: InspectionMemoRequestDTO = {
                        "critType":        row.critType,
                        "critSN":          row.critSN,
                        "critCode":        row.critCode,
                        "critRev":         row.critRev,
                        "businessUnit":    row.originatingBusinessUnit,
                        "reqCritApproval": this.inspectionData.ipSetup.reqCritApproval,
                        "memoRequestDTO":  {
                            "rStatus":    'A',
                            "mtsn":       row.instructionsMTSN,
                            "moduleType": 'IP'
                        }
                    };
                    insturctionsListRequest.instructions.push( instructionParams );
                }
            } );
            //Call server using insturctionsListRequest.
            this.ipInspectResultService.getIPInstructionsTextList( insturctionsListRequest ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(this.getVariMessage(data.message));
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.createNC( uniqueCriteriaList, data );
                }
            } );
        } else {
            this.createNC( uniqueCriteriaList, null );
        }
    }

    async createInstResultCombinedAttachmentGrp(listToPopulateWithAttachmentGrp: any[], criteriaList: any[]) {
        let allAttachListToCombine: CombineAttachmentRequestDTO[] = [];
        criteriaList.forEach(criterion => {
            let attachListToCombine: AttachmentRequestDTO[] = [];
            if(this.inspectionData.ipTypeObj.critInstToNc === 'T') {
                let attachment = {
                    attachmentGrp:  criterion.attachmentGrp ? criterion.attachmentGrp : 0,
                    businessUnit:   criterion.businessUnit ? criterion.businessUnit : "",
                    moduleType:     "IP"
                };
                attachListToCombine.push(attachment);
            }
            if(this.inspectionData.ipTypeObj.critRmrkToNc === 'T') {
                let attachment = {
                    attachmentGrp:  criterion.resultAttachmentGrp ? criterion.resultAttachmentGrp : 0,
                    businessUnit:   criterion.businessUnit ? criterion.businessUnit : "",
                    moduleType:     "IP"
                }
                attachListToCombine.push(attachment);
            }
            let list: CombineAttachmentRequestDTO = {
                attachListToCombine: attachListToCombine,
                destBusinessUnit:    criterion.businessUnit,
                destModuleType:      "NC"
            }
            allAttachListToCombine.push(list);
        });
        if(allAttachListToCombine.length > 0) {
            let params: AllCombineAttachmentRequestDTO = {
                allAttachListToCombine: allAttachListToCombine,
            }
            const data = await firstValueFrom(this.ipInspectResultService.getCombinedAttachmentGrp(params));
            let combinedAttachGrpList = data.combinedAttachmentGrpList;
            for ( let i = 0; i < criteriaList.length; i++) {
                listToPopulateWithAttachmentGrp[i].attachmentGrp = combinedAttachGrpList[i];
            }
            return Promise.resolve();
        } else {
            return Promise.resolve();
        }
    }

    async createNC ( uniqueCriteriaList, instructionsList?, isSerialNumValidated? ) {
        //JPC 4/7/16 ID#31949 If all criteria are used then complete the IP.  Nonserialized is handled in ncQtySelect.
        //mwi 6/6/2106 #31965 - added check for allCriteriaProcessed - we only want to run this code if we have populated all the criteria in the inspection
        // if (this.traceableRecord() && this.allCriteriaUsed && this.allCriteriaProcessed) {
        //     this.entryStateParams.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
        //     this.entryStateParams.saveInspectionRowRequestDTO.isSaving = true;
        //      this.entryStateParams.saveInspectionRowRequestDTO.isCompleting = true;
        //     this.angularDataService.saveInspection(this.entryStateParams.saveInspectionRowRequestDTO, true);  //Don't wait for this to finish.
        // }
        let mrbSerials = this.getSelectedMrbSerials();

        if (!isSerialNumValidated && mrbSerials.length > 0) {
            this.validateSerialNumForNC(mrbSerials, uniqueCriteriaList, instructionsList);
            return;
        }

        //Make a list of unique serial numbers for the TraceableElements.
        let traceableElements: TraceableElementDTO[] = [];
        mrbSerials.forEach( row => {
            let transactSN;

            if (row.serialNum) {
                transactSN = lodash.find( this.serialList, { 'serialNum': row.serialNum } );
            } else if (row.lotCode) {
                transactSN = lodash.find( this.serialList, { 'lotCode': row.lotCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.dateCode) {
                transactSN = lodash.find( this.serialList, { 'dateCode': row.dateCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.heatCode) {
                transactSN = lodash.find( this.serialList, { 'heatCode': row.heatCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.traceCode) {
                transactSN = lodash.find( this.serialList, { 'traceCode': row.traceCode, 'ipTransactPk': row.ipTransactPk } );
            }
            if (transactSN) {
                traceableElements.push( {
                    "businessUnit":      this.inspectionData.ipRec.businessUnit,
                    "transactSn":        0,
                    "serialNumber":      row.serialNum,
                    "dateCode":          row.dateCode,
                    "heatCode":          row.heatCode,
                    "lotCode":           row.lotCode,
                    "traceCode":         row.traceCode,
                    "quantity":          row.quantity ? row.quantity : 1,
                    "modLinkTransactSn": transactSN.ipTransactSn,
                    "modLinkFrom":       "IP",
                    // TFS 2569696 (feature-flagged by com.deltek.tip.ip.2569696): carry the
                    // serial-traceable flag from the IP path so serial-traceable NCs raised against
                    // serialized work orders match correctly. When disabled the property is omitted
                    // (arrives undefined), i.e. the original pre-fix behavior.
                    ...(this.featureFlagService.isEnabled(FeatureFlagKeys.IP_NC_SERIAL_TRACEABLE)
                        ? { "isSerialNumberTraceable": !!row.serialNum }
                        : {})
                } );
            }
        } );

        var defects: DefectDTO[] = [];

        uniqueCriteriaList.forEach( row =>{
            if ( instructionsList ) { //null because this.ipRecordData.ipTypeObj.critInstToNc is "F"alse.
                const arow = instructionsList.instructions.filter( textRow =>{
                    return textRow.critType === row.critType && textRow.critSN === row.critSN && textRow.critCode === row.critCode && textRow.critRev === row.critRev;
                } );
                row.instructions = "";
                if ( lodash.isArray( arow ) && arow.length > 0 ) {
                    if ( this.inspectionData.ipTypeObj.critInstHeaderToNc === 'T' ) {
                        row.instructions = "Criteria Instructions: \n";
                    }
                    let htmlText = arow[0].memoHtml;
                    let wrapped = $( "<div>" + htmlText + "</div>" );
                    wrapped.find( "meta" ).remove();
                    wrapped.find( "title" ).remove();
                    row.instructions = row.instructions.concat( wrapped.html() );
                }
            } else {
                row.instructions = "";
            }
            let resultText = "";
            if ( this.inspectionData.ipTypeObj.critRmrkToNc === 'T' ) {
                if ( this.inspectionData.ipTypeObj.critRmrkHeaderToNc ) {
                    resultText = "Remarks: \n";
                }
                resultText = resultText.concat( row.result ? row.result : "" );
            }
            let serials_ = null;
            serials_ = row.serials; //Pass serials for A or V measurementType.
            var critHeader = "";
            if (this.inspectionData.ipTypeObj.critRmrkToNc === 'T' && row.measurementType === 'V' && row.measurementRequired) {
                //                serials = row.serials;
                critHeader = "<p>Criteria Measurements: \n</p>";
                critHeader = critHeader.concat("<p>Criteria Code: ").concat( row.critCode ).concat( " | Criteria Description: " )
                    .concat( row.critDesc ).concat( " | Min: " ).concat( row.specMin ).concat( " | Target: " ).concat( row.target )
                    .concat( " | Max: " ).concat( row.specMax ).concat( "</p>\n" );
                let measurements = this.domain.inspectDetails().specificCriteriaDTOList.filter( c => {
                    return c.critCode === row.critCode && c.critSN === row.critSN && c.critType === row.critType;
                } );
                measurements.forEach( m =>{
                    if ( m.serialNumber ) {
                        critHeader = critHeader.concat( "<p>SN: " ).concat(m.serialNumber && m.serialNumber != "" ? m.serialNumber : "<blank>").concat( " | " );
                    }
                    if(m.piece && m.measure){
                    critHeader = critHeader.concat( "Piece: " ).concat( m.piece )
                        .concat( " |  Variable: " ).concat( m.measure.toString() ).concat( "</p>\n" );
                    }
                } );
                critHeader = critHeader.concat("\n");
            }
            defects.push( {
                "critCode":        row.critCode,
                "critSN":          row.critSN,
                "critType":        row.critType,
                "defectCode":      row.defectCode,
                "failQty":         row.failQty,
                "instructions":    row.instructions,
                "defectLocation":  "",
                "remarks":         resultText,
                "measurementText": critHeader,
                "loginId":         this.inspectionData.ipRec.loginId,
                "modLinkFrom":     "IP",
                "modLinkSn":       this.inspectionData.ipRec.ipsn,
                "serials":         serials_
            } );
        } );

        if (this.inspectionData.ipTypeObj.critInstToNc == 'T' || this.inspectionData.ipTypeObj.critRmrkToNc == 'T') {
            await this.createInstResultCombinedAttachmentGrp(defects, uniqueCriteriaList);
        }

        const nonconformanceListDto: NonconformanceListDto = {
            "ncsn":                this.ncsn ? this.ncsn : 0,
            "modLinkSn":           this.inspectionData.ipRec.ipsn,
            "modLinkFrom":         "IP",
            "isSerialized":        this.isSerialControlled(mrbSerials),
            "lotControlled":       this.isLotControlled(mrbSerials),
            "lotQty":              this.inspectionData.ipRec.lotQty,
            "ncType":              this.selectedNcType ? this.selectedNcType.typeCode : "",
            "ncTypeRev":           this.selectedNcType ? this.selectedNcType.typeRev : 0,
            "traceableElements":   traceableElements,
            "defects":             defects,
            "factoryCode":         this.inspectionData.ipRec.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
            "location":            this.inspectionData.ipRec.location,
            "programCode":         this.inspectionData.ipRec.programCode,
            "workCenter":          this.inspectionData.ipRec.workCenter,
            "contract":            this.inspectionData.ipRec.contract,
            "commRefNum":          this.inspectionData.ipRec.commRefNum,
            "project":             this.inspectionData.ipRec.project,
            "partCriticalityCode": this.inspectionData.ipRec.partCriticalityCode,
            "drawingRev":          this.inspectionData.ipRec.drawingRev,
            "transactionList":     this.getSelectedMrbSerials(),
            "ncQty":               0,
            "inspectionQty":       this.inspectionData.ipRec.lotQty
        };
        if ( traceableElements.length > 0 ) {
            //mwi 6/6/2016 #31965 - if we are trying to update an NC then call updateNC otherwise open the NC create screen
            if ( this.processMode == "update" ) {
                this.updateNC( defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.angularDataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
            } else {
                this.createNewNCFromIP( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
                // this.navigateToCreate(null, nonconformanceListDto, null, this.inspectionData, this.selectedNcType);
            }
        } else {
            //JPC 4/15/16 ID#32326 If non-serialized then
            // for a single criteria fail, the nc's qty nc is the fail qty of the single criteria.
            if ( nonconformanceListDto.defects.length == 1 ) {
                nonconformanceListDto.ncQty = nonconformanceListDto.defects[0].failQty;
            } else { //For lot qty > 1, if any failed criteria has failed the entire lot, then the NC's qty NC will be the lot qty.
                let failedFullQty = nonconformanceListDto.defects.some( defect =>{
                    return defect.failQty == this.inspectionData.ipRec.lotQty;
                } );
                if ( failedFullQty ) {
                    nonconformanceListDto.ncQty = this.inspectionData.ipRec.lotQty;
                }
            }

            if ( nonconformanceListDto.lotQty == 1 ) {
                nonconformanceListDto.ncQty = 1;
                nonconformanceListDto.inspectionQty = 1;
                if ( this.processMode == "update" ) {
                    this.updateNC( defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.angularDataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
                } else {
                    this.createNewNCFromIP( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
                }
            } else {
                this.quantitySelectPrompt( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
            }

            // this.entryStateParams.businessUnit = this.ipRecordData.businessUnit;
            // this.entryStateParams.ipsn = this.ipRecordData.ipsn;
        }
    }

    isSerialControlled(mrbSerials) {
        let isSerialControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                if (mrbSerials[index].serialNum) {
                    isSerialControlled = true;
                    break;
                }
            }
        }
        return isSerialControlled;
    }

    isLotControlled(mrbSerials) {
        let isLotControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                if (mrbSerials[index].lotCode || mrbSerials[index].dateCode || mrbSerials[index].heatCode) {
                    isLotControlled = true;
                    break;
                }
            }
        }
        return isLotControlled;
    }

    sortSelectedByCriteria () { //JPC 4/6/16 ID#31949
        this.selectedCriteria.sort( ( a, b ) =>{
            let v1 = 0;
            if ( a.critCode > b.critCode ) {
                v1 = 1;
            }
            if ( a.critCode < b.critCode ) {
                v1 = -1;
            }
            if ( v1 === 0 ) {
                let v2 = a.critSN - b.critSN;
                if ( v2 === 0 ) {
                    if ( a.critType > b.critType ) {
                        return 1;
                    }
                    if ( a.critType < b.critType ) {
                        return -1;
                    }
                    return 0;
                } else {
                    return v2;
                }
            }
            return v1;
        } );
    }

    quantitySelectPrompt ( ncNumber, inspectionData, nonconformanceListDto, selectedNcType ) {
        showModal(this.ncQtySelect()?.nativeElement);
        this.lotQty = 0;
        this.inspectionQty = 0;
        this.ncQty = 0;
        if ( nonconformanceListDto && nonconformanceListDto.lotQty ) {
            this.lotQty = nonconformanceListDto.lotQty;
            if ( nonconformanceListDto.ncQty ) {
                this.ncQty = nonconformanceListDto.ncQty;
            }
        }

        this.inspectionQty = this.lotQty;
        this.tempNonconformanceListDto = nonconformanceListDto;
    }

    createNonSNNCFromIP () {
        let errorMessage = "";
        if ( this.inspectionQty < 1 ) {
            errorMessage = errorMessage.concat( "Inspection Quantity must be greater than zero. \n" );
        }
        if ( this.ncQty < 1 ) {
            errorMessage = errorMessage.concat( "Nonconforming Quantity must be greater than zero. \n" );
        }
        if ( this.inspectionQty > this.lotQty ) {
            errorMessage = errorMessage.concat( "Inspection Quantity must be less than or equal to the Lot Quantity." );
        }
        if ( this.ncQty > this.lotQty ) {
            errorMessage = errorMessage.concat( "Nonconforming Quantity must be less than or equal to the Lot Quantity." );
        }
        if ( errorMessage === "" ) {
            hideModal(this.ncQtySelect()?.nativeElement);
            if ( this.tempNonconformanceListDto ) {
                this.tempNonconformanceListDto.inspectionQty = this.inspectionQty;
                this.tempNonconformanceListDto.ncQty = this.ncQty;
            }
            //mwi 6/7/2016 #31965 - call updateNC to update an existing Nc if we are in update mode
            if ( this.processMode == "update" ) {
                this.updateNC( this.tempNonconformanceListDto.defects, this.tempNonconformanceListDto.traceableElements, this.tempNonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.angularDataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
            } else {
                this.createNewNCFromIP( this.ncNumber, this.inspectionData, this.tempNonconformanceListDto, this.selectedNcType );
            }
        } else {
            this.warningMessage.set(errorMessage);
            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openIpNcHist () {
        this.findFormLoaded.ipNcHistory = true;
        setTimeout(() => {
            this.domain.dispatchEvent("OPEN_IP_NC_HIST");
            // this.tipSharedService.rootScope.$broadCast("OPEN_IP_NC_HIST");
        }, 0);
    }

    closeHistoryModal() {
        this.findFormLoaded.ipNcHistory = false;
        hideModal(this.historyModal()?.nativeElement);
    }

    canCreateConfiguration ( selectedRows ) {
        let canUpdate = false;
        let canCreate = false;
        if ( selectedRows.length > 1 ) {
            canCreate = ( !this.inspectionViewOnly() && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
        } else if ( selectedRows.length == 1 ) {
            canCreate = ( !this.inspectionViewOnly() && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
            canUpdate = ( selectedRows[0].configCreated === 'T' && this.domain.inspectDetails().ipPwadmin.allowConfigUpdate === 'T' && this.snSetup.enableConfigUpdate === 'T') ? true : false;
        } else  {
            canCreate = this.isConfigurationRequired();
        }
        return canCreate || canUpdate;
    }

    hasAllSerialsWithoutConfiguration ( selectedRows ) {
        let createConfig = true;
        for ( let i = 0; i < selectedRows.length && createConfig; i++ ) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if ( createConfig && selectedRows.length == 0 ) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired () {
        if ( this.domain.inspectDetails().ipPwadmin.allowConfigCreate === 'T' ) {
            return true;
        } else {
            return false;
        }
    }

    clickOnNonTraceableConfiguration () {
        let params = {
            "workOrder":    this.domain.inspectDetails().ipRec.workOrder,
            "partNumber":   this.domain.inspectDetails().ipRec.partNumber,
            "businessUnit": this.userData.businessUnit,
        };
        return this.ipInspectResultService.getConfigurationForNonTraceableIP( params ).subscribe( data =>{
            if ( data.message ) {
                if ( data.message == "NO_RECORD_FOUND" ) {
                    this.createTcForNonTraceableIp();
                } else {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                if ( data.snUpperLevel) {
                    let params = {
                        "workOrder":  this.domain.inspectDetails().ipRec.workOrder,
                        "partNumber": this.domain.inspectDetails().ipRec.partNumber,
                        "snSetup":    this.snSetup,
                        "snPwadmin":  this.snPwadmin,
                        "accessType": "E"
                    };
                    if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
                        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'], params);
                    } else {
                        this.navigate(['/app/traceableconfiguration/tcdetail'], params);
                    }
                } else {
                    this.createTcForNonTraceableIp();
                }
            }
        } );
    }

    setTccData() {

    }

    createTcForNonTraceableIp () {
        this.tccData = {};
        this.tccTopView.set(this.ipInspectResultService.getTccTop(this));
        this.tccMiddleView.set(this.ipInspectResultService.getTccMiddle(this));
        this.tccBottomView.set(this.ipInspectResultService.getTccBottom(this));
        let combinedArrayOfAllSection = [ this.tccTopView(), this.tccMiddleView(), this.tccBottomView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.startCreateConfigForNonTraceableIp();
        this.assignViewDataSourcesTc( this.tccTopView(), this.tccMiddleView(), this.tccBottomView() );
        showModal(this.sfeSnCreateConfigModal()?.nativeElement);
    }

    startCreateConfigForNonTraceableIp () {
        this.tccData.workOrder = this.domain.inspectDetails().ipRec.workOrder;
        this.tccData.partNumber = this.domain.inspectDetails().ipRec.partNumber;
        this.tccData.partRevision = this.domain.inspectDetails().ipRec.partRevision ? this.domain.inspectDetails().ipRec.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.quantity = this.domain.inspectDetails().ipRec.lotQty;
        this.tccData.ipsn = this.domain.inspectDetails().ipRec.ipsn;
        this.tccData.operationCode = "";
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.lotCode = '';
        this.getWorkOrderLotCode();
        this.tccData.ulComments = '';
        this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc( this.tccTopView(), this.tccMiddleView(), this.tccBottomView() );
        this.getUserPreference().then( () => {
            if ( this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited ) {
                showModal(this.warningMessYesNoUseDefaultOperation()?.nativeElement);
                this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if ( this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( true );
            } else if ( !this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( false );
            }
        } );
    }

    getWorkOrderLotCode() {
        if (this.tccData.workOrder) {
            let params = {
                "workOrder":    this.tccData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            return this.ipInspectResultService.getWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.workOrder) {
                        this.tccData.lotCode = data.workOrder.lotCode;
                    }
                }
            });
        }
    }

    navigateToTc ( selectedRow ) {
        let params = {
            "serialNum":  selectedRow.serialNum,
            "partNumber": selectedRow.partNumber,
            "workOrder":  this.domain.inspectDetails().workOrder.workOrder,
            "snSetup":    this.snSetup,
            "snPwadmin":  this.snPwadmin,
            "lotCode":    selectedRow.lotCode,
            "dateCode":   selectedRow.dateCode,
            "traceCode":  selectedRow.traceCode,
            "heatCode":   selectedRow.heatCode,
            "ipsn":       this.domain.inspectDetails().ipRec.ipsn,
            "accessType": "E",
            "stateToReturn": this.fromState.indexOf('shopfloorexecution') !== -1 ?
                '/app/shopfloorexecution/sfeipinspectresult' : '/app/ipinspect/ipinspectresult'
        };
        if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
            this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'], params);
        } else {
            this.navigate(['/app/traceableconfiguration/tcdetail'], params);
        }
    }

    clickConfiguration () {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows.length > 1 ) {
            this.createTc();
        } else if ( selectedRows.length == 1 ) {
            if ( selectedRows[0].configCreated === 'T' ) {
                this.navigateToTc( selectedRows[0] );
            } else {
                this.createTc();
            }
        }
    }

    createTc () {
        this.tccData = {};
        this.tccTopView.set(this.tcDetailService.getTccTop(this));
        this.tccMiddleView.set(this.tcDetailService.getTccMiddle(this, true));
        this.tccBottomView.set(this.tcDetailService.getTccBottom(this));
        let combinedArrayOfAllSection = [ this.tccTopView(), this.tccMiddleView(), this.tccBottomView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig( selectedRows );
        this.assignViewDataSourcesTc( this.tccTopView(), this.tccMiddleView(), this.tccBottomView() );
        showModal(this.sfeSnCreateConfigModal()?.nativeElement);
    }

    assignViewDataSourcesTc ( tccTopView, tccMiddleView, tccBottomView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( tccTopView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( tccMiddleView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( tccBottomView );
    }

    initCreateConfig ( selectedRows ) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig () {
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.domain.inspectDetails().ipRec.workOrder;
        this.tccData.partNumber = this.domain.inspectDetails().ipRec.partNumber;
        this.tccData.ipsn = this.domain.inspectDetails().ipRec.ipsn;
        this.tccData.partRevision = this.domain.inspectDetails().ipRec.partRevision ? this.domain.inspectDetails().ipRec.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        this.tccData.operationCode = "";
        //When only one row is selected
        if ( selectedRows.length == 1 && selectedRows[0].serialNum ) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push( this.tccData.serialNumber );
            this.lookUpUIElementById.get("tccSerialNumber").isVisible = true;
            this.tccData.quantity = selectedRows[0].quantity;
        } else if ( selectedRows ) {
            this.tccData.serialNumber = "";
            for ( let key in selectedRows ) {
                if ( selectedRows[key].serialNum ) {
                    this.tccData.serialNumberList.push( selectedRows[key].serialNum );
                }
                this.tccData.quantity = selectedRows[key].quantity ? selectedRows[key].quantity : 1;
            }
        }
        this.tccData.lotCode = lodash.toUpper(selectedRows[0].lotCode);
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = lodash.toUpper(selectedRows[0].dateCode);
        this.tccData.heatCode = lodash.toUpper(selectedRows[0].heatCode);
        this.tccData.traceCode = lodash.toUpper(selectedRows[0].traceCode);
        this.lookUpUIElementById.get("tccOperationCode").isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if ( this.snSetup && this.snSetup.activateTraceItemConfig == 'T' ) {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.get("tccLotCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccDateCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccHeatCode").isReadOnly = false;
            this.lookUpUIElementById.get("tccTraceCode").isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc( this.tccTopView(), this.tccMiddleView(), this.tccBottomView() );
        this.getUserPreference().then( () => {
            if ( this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited ) {
                showModal(this.warningMessYesNoUseDefaultOperation()?.nativeElement);
                this.defaultOperationWarningMessage = this.lang().USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if ( this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( true );
            } else if ( !this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( false );
            }
        } );
    }

    validateData() {
        if (!this.tccData.partNumber || !this.tccData.workOrder) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_A_WORK_ORDER_AND_PART_NUMBER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.tccData.operationCode) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                setTimeout(() => {
                    $('#tccOperationCode').focus();
                }, 100);
            });
            return false;
        }
        return true;
    }

    retrivePartRev () {
        if (!this.validateData()) {
            return;
        }
        hideModal(this.sfeSnCreateConfigModal()?.nativeElement);
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.inspectDetails().ipRec.workOrder,
            "partNumber":   this.domain.inspectDetails().ipRec.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.inspectDetails().ipRec.partRevision
        };
        return this.ipInspectResultService.getConfigurationPartRev( params ).subscribe( data =>{
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.inspectDetails().ipRec.partRevision ? this.domain.inspectDetails().ipRec.partRevision : this.snSetup.substPartRev;
            if ( data.message ) {
                if ( data.message == "NO_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    showModal(this.noTcBomWarningMessYesNo()?.nativeElement);
                } else if ( data.message == "SINGLE_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.lang().SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = this.partRevWarningMessage.replace( "%1%", this.configurationPartRev );
                    showModal(this.singleTcBomWarningMessYesNo()?.nativeElement);
                } else if ( data.message == "MULTIPLE_TC_BOM_FOUND" ) {
                    this.snBOMUpperList.set(data.snBOMUpperList);
                    this.multipleTCBom = true;
                    showModal(this.bomPartRevisionModal()?.nativeElement);
                    if (this.snBOMUpperList().length > 0) {
                        this.selectBOMPartRevGrid()?.getGridInstance().selectRows(this.snBOMUpperList()[0] as any[], false);
                    }
                } else {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.createTCConfig();
            }
        } );
    }

    noTcBomModalResponseYes () {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse () {
        hideModal(this.noTcBomWarningMessYesNo()?.nativeElement);
        hideModal(this.sfeSnCreateConfigModal()?.nativeElement);

    }

    singleTcBomWarningResponse () {
        hideModal(this.singleTcBomWarningMessYesNo()?.nativeElement);
        hideModal(this.sfeSnCreateConfigModal()?.nativeElement);
    }

    singleTcBomModalResponseYes () {
        this.createTCConfig();
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return firstValueFrom(this.ipInspectResultService.getUserPref( params )).then( data =>{
            if ( data.ldata ) {
                let userPrefdata = JSON.parse( data.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
                this.ClockOffCompletingSFEOP = false;
            }
            return Promise.resolve([]);
        } );
    }

    useTraceableBOM ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        hideModal(this.warningMessYesNoUseTraceableBom()?.nativeElement);
        this.createConfig( true );
    }

    useDefaultOpCode ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc( this.tccTopView(), this.tccMiddleView(), this.tccBottomView() );
        hideModal(this.warningMessYesNoUseDefaultOperation()?.nativeElement);
    }

    createTCConfig () {
        // if ( this.snSetup.useAllRevsWhenUsingBom == "T" && this.tccData.workOrder == "N/A" ) {
        //     let params = {
        //         "workOrder":    this.tccData.workOrder,
        //         "businessUnit": this.userData.businessUnit,
        //         "partNumber":   this.tccData.partNumber
        //     };
        //     this.ipInspectResultService.getTraceableBOMUpper( params ).then ( ( data ) => {
        //         if ( data.message ) {
        //             this.warningMessage.set(data.message);
        //             this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
        //         } else {
        //             if ( data.snBOMUpperList.length > 0 ) {
        //                 this.snBOMUpperList = data.snBOMUpperList;
        //                 this.bomPartRevExits = true;
        //                 angular.element( '#bomPartRevisionModal' ).modal( 'show' );
        //             } else {
        //                 this.createConfig();
        //             }
        //         }
        //     } );
        // } else {
        this.createConfig();
        // }
    }

    createConfig ( useTraceableBomConfirmed? ) {
        //Ask user to use traceable config BOM
        if ( !useTraceableBomConfirmed ) {
            if ( this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T' ) {
                showModal(this.warningMessYesNoUseTraceableBom()?.nativeElement);
                this.warningMessage.set(this.lang().DO_YOU_WANT_TO_USE_BOM);
                return;
            }
            //  else if (this.snPwadmin.promptUserForBom === 'F') {
            //     this.tccData.useTraceBom = 'T';
            // }
        }
        let self = this;
        let params = lodash.cloneDeep( this.tccData );
        if ( this.bomPartRevExits ) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.configurationPartRev ? this.configurationPartRev : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        this.ipInspectResultService.createTc( params ).subscribe ( ( data ) => {
            this.failedSerialList = [];
            if ( data.message ) {
                if ( data.message == "INVALID_OPERATION_CODE" ) {
                    if ( this.snSetup.operationValidate === 'V' || this.snSetup.operationValidate === 'N' ) {
                        this.validationWarningMessage = this.lang().WARNING_ENTER_VALID_OPERATION_CODE;
                        this.tccData.operationCode = "";
                        this.operationCodeField = true;
                        showModal(this.validationWarningMess()?.nativeElement);
                    }
                    if ( this.snSetup.operationValidate === 'L' ) {
                        this.validationWarningMessage = this.lang().SOFT_OPERATION_CODE_YES_NO;
                        this.operationCodeField = true;
                        showModal(this.validationWarningMessYesNo()?.nativeElement);
                    }
                } else if ( data.message == "NO_TRACEABLE_BOM_FOR_PN" ) {
                    this.validationWarningMessage = this.lang().NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.NO_TRACEABLE_BOM_FOR_PN = true;
                    showModal(this.validationWarningMessYesNo()?.nativeElement);
                } else if ( data.message == "INVALID_SERIAL_NUM" ) {
                    this.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if ( this.failedSerialList.length > 0 ) {
                        serial = this.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if ( this.snSetup.cnfgUSnValidate === 'V' ) {
                        this.validationWarningMessage = this.lang().PREVENT_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        this.validationWarningMessage = this.validationWarningMessage.replace( "%1%", this.tccData.partNumber );
                        this.validationWarningMessage = this.validationWarningMessage.replace( "%2%", serial );
                        showModal(this.validationWarningMess()?.nativeElement);
                    }
                    if ( this.snSetup.cnfgUSnValidate === 'L' ) {
                        this.validationWarningMessage = this.lang().WARN_INVALID_SERIAL_NUM;
                        this.serialNumberValidationFailed = true;
                        this.validationWarningMessage = this.validationWarningMessage.replace( "%1%", this.tccData.partNumber );
                        this.validationWarningMessage = this.validationWarningMessage.replace( "%2%", serial );
                        showModal(this.validationWarningMessYesNo()?.nativeElement);
                    }
                } else if ( this.lang()[data.message] ) {
                    this.warningMessage.set(this.lang()[data.message]);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                // angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                this.ipInspectResultGridData.update(gridData => {
                    const updatedData = [...gridData];
                    for ( let responseRows in data.assignedTransectionList ) {
                        for ( let i = 0; i < updatedData.length; i++ ) {
                            if (updatedData[i].serialNum == data.assignedTransectionList[responseRows].serialNum &&
                                updatedData[i].lotCode == data.assignedTransectionList[responseRows].lotCode &&
                                updatedData[i].heatCode == data.assignedTransectionList[responseRows].heatCode &&
                                updatedData[i].dateCode == data.assignedTransectionList[responseRows].dateCode) {
                                updatedData[i] = {...updatedData[i], configCreated: data.assignedTransectionList[responseRows].configCreated};
                            }
                        }
                    }
                    return updatedData;
                });
            }
        } );
    }

    cancelPartRevSelect () {
        hideModal(this.bomPartRevisionModal()?.nativeElement);
        hideModal(this.sfeSnCreateConfigModal()?.nativeElement);
    }

    partRevFromModal () {
        // if ( this.multipleTCBom ) {
        //     this.startCreateConfig();
        // }
        this.createConfig(true);
    }

    warningResponse () {
        if ( this.operationCodeField ) {
            if ( this.snSetup.operationValidate === 'L' ) {
                //TODO: Mahbub - focus inside modal
                // angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                //     $( '#operationCode' ).focus();
                // } );
            } else {
                //TODO: Mahbub - focus inside modal
                // angular.element( '#validationWarningMess' ).on( 'hidden.bs.modal', ( e ) => {
                //     $( '#operationCode' ).focus();
                // } );
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            //Auto select first row with invalid serial number
            let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( this.failedSerialList.length > 0 ) {
                for ( let i = 0; i < selectedRows.length ; i++ ) {
                    if ( selectedRows[i].serialNum == this.failedSerialList[0] ) {
                        dataGrid.selectRows( selectedRows[i], false );
                    }
                }
            }
            this.tccData.skipSerialPartValidation = false;
            this.serialNumberValidationFailed = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            hideModal(this.validationWarningMessYesNo()?.nativeElement);
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes () {
        if ( this.operationCodeField ) {
            //TODO: Mahbub - blur inside modal
            // angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
            //     $( '#operationCode' ).blur();
            // } );
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            if ( this.failedSerialList.length > 0 ) {
                this.tccData.serialListToSkipValidation.push( this.failedSerialList[0] );
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            hideModal(this.validationWarningMessYesNo()?.nativeElement);
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    getSnSetup () {
        return this.ipInspectResultService.getSnSetup().subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetup = data.snSetup;
            }
        } );
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let self = this;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.ipInspectResultService.getSnPwAdmin( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snPwadmin = data.snPwadmin;
                }
            } );
    }

    canEditIP () {
        let returnVal = true;
        if (this.domain.lockedByOther()) {
            returnVal = false;
        } else if ( this.domain.IPAccess !== 'E' ) {
            returnVal = false;
        } else if ( this.domain.locus() === 'SFE' ) {
            returnVal = this.domain.sfePwAdmin.shopFloorInspection === 'T' && !(this.domain.externalDomain && (this.domain.externalDomain.sfeViewOnly() ?? false)) && !this.domain.ncHoldStatusWorkflow();
        } else if (this.domain.ncHoldStatusWorkflow()) {
            returnVal = false;
        }
        return returnVal;
    }

    drilldownRevisedBy ( index ) {
        let datagrid = this.ipInspectResultGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.showInfoDrillDown(data.whoResp, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            } );
        }
    }

    updateInstructionRemarks() {
        this.dataModified();
        this.setHasChanged();
        this.inspectionData.ipRec.remarksUpdated = true;
    }

    saveinspectorRemarksAttachments(attachmentGrp: number): void {
        this.inspectorRemarksAttachSettings.update(settings => ({...settings, attachmentGrp}));
        this.inspectionData.ipRec.attachmentGrp = attachmentGrp;
        this.dataModified();
        this.setHasChanged();
    }

    resetToOrig () {
        this.setFlagChange( false );
        this.unlockIP( false );
        this.getData();
    }

    addStandardRemarks () {
        this.moduleTypeForStandardRemark = 'appliesToIpResult';
        this.memoTextFindForm.loadComponent().then(element => {
            const copyToAttachmentDTO: AttachmentRequestDTO = {
                "moduleType":    this.inspectorRemarksAttachSettings().moduleType,
                "rStatus":       "A",
                "businessUnit":  this.inspectorRemarksAttachSettings().businessUnit,
                "attachmentGrp": this.inspectorRemarksAttachSettings().attachmentGrp
            };
            element.showFindForm(false, true, copyToAttachmentDTO);
        })
    }

    memoTextFindFormGridClickOK(data: MemoTextFindFormResponse): void {
        if (data.textAction == 'P' && this.currentInspectorRemarks() ) {
            this.currentInspectorRemarks.set(data.memoText + "\n" + this.currentInspectorRemarks());
        } else if (data.textAction == 'A' && this.currentInspectorRemarks() ) {
            this.currentInspectorRemarks.set(this.currentInspectorRemarks() + "\n" + data.memoText);
        } else {
            this.currentInspectorRemarks.set(data.memoText);
        }
        this.inspectionData.ipRec.remarksUpdated = true;
        const attachmentGrp = data.attachmentGrp || this.inspectorRemarksAttachSettings().attachmentGrp;
        this.saveinspectorRemarksAttachments(attachmentGrp);
    }

    viewSpcPastResults() {
        if (this.domain.inspectDetails().ipRec.inspStatus == 'C') {
            this.actuallyViewSpcPastResults();
        } else {
            this.warningMessage.set(this.lang().INSPECTION_NOT_COMPLETE_SPC_WILL_NOT_INCLUDE_DATA);
            this.modalContinue = () => {
                this.modalContinue = () => null;
                this.modalNo = () => null;
                this.actuallyViewSpcPastResults();
            };
            showModal(this.warningMessageYesNo()?.nativeElement);
        }
    }

    actuallyViewSpcPastResults() {
        let spcCritSn =  this.getCritSnForSpc();

        let params: StandaloneSpcPastResultDetailParams = {
            "partNumber":            this.inspectionData.ipRec.partNumber,
            "machine":               'FROMIP',
            "businessUnit":          this.inspectionData.ipRec.businessUnit,
            "workCenter":            this.inspectionData.ipRec.workCenter,
            "operationCode":         this.inspectionData.ipRec.operationCode,
            "critSn":                spcCritSn,
            "workOrder":             this.inspectionData.ipRec.workOrder,
            "showSessionUptoDate":   this.inspectionData.ipRec.dateCompleted
        };
        this.spcResultDetailsComponent.loadComponent().then(element => {
            element.openStandaloneSpcPastResultsDetails(params);
        })
    }

    getCritSnForSpc() {
        let critSn: number[] = [];
        let mp = new Map();
        for (let i = 0;i < this.specificCriteriaDTOList.length;i++) {
            let sn = this.specificCriteriaDTOList[i].spcCritSn;
            if (!isObjectNullOrEmpty(sn) && !mp.has(sn)) {
                mp.set(sn, 1);
                critSn.push(sn);
            }
        }
        return critSn;
    }

    openTraceableHistory() {
        this.traceableHistoryListGridConfig.set(this.getTraceableHistoryListGridConfig());
        let params = {
            "workOrder":    this.inspectionData.ipRec.workOrder,
            "serialNumber": this.ipResultTransRow.serialNum,
            "partNumber":   this.ipResultTransRow.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.ipInspectResultService.getTraceHistoryList(params).subscribe(result => {
            if (result.message) {
                this.warningMessage.set(result.message);
                this.messageDialogBoxService.show(this.warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.traceableHistoryListGridData.set(result.ipTraceHistsList);
                showModal(this.traceableHistoryModal()?.nativeElement);
            }
        });
    }

    getTraceableHistoryListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceableHistoryListGridContainer);
        gridConfig.columns = this.ipInspectResultService.getTraceHistoryGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            this.traceableHistoryListGrid()?.getGridInstance().option( 'selection.mode', 'single' );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if (e.component.getSelectedRowsData() && e.component.getSelectedRowsData()[0]) {
                this.selectTraceHistRow = e.component.getSelectedRowsData()[0];
                this.traceHistoryAttachSettings.update(settings => ({...settings, attachmentGrp: this.selectTraceHistRow.attachmentGrp}));
                this.getTcHistoryMemoText(this.selectTraceHistRow);
            }
        };
        return gridConfig;
    }

    getTcHistoryMemoText(row: IpTraceableHistoryResponseDTO) {
        let memoParams: MemoRequestDTO = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "mtsn":         row.transHistMtsn
        };
        this.ipInspectResultService.getMemoText(memoParams).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(data.message);
                this.messageDialogBoxService.show(this.warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.traceHistoryMemoText.set(data.text);
            }
        });
    }

    setEditorConfigForInspRem() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.currentInspectorRemarks.set(quillInstane.root.innerHTML);
                    this.updateInstructionRemarks();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus == "C" && this.domain.inspectDetails().ipPwadmin.editClosedInsp !== "T");
        editorConfig.bindingOptions = {
            "readOnly": !this.canEditIP() || (this.domain.inspectDetails().ipRec.inspStatus == "C" && this.domain.inspectDetails().ipPwadmin.editClosedInsp == "F") || this.domain.lockedByOther(),
            "disabled": false
        }
        setHtmlConfigToComponent(this.inspectorRemarksEditor(), editorConfig);
    }

    openZoomMemo(id: string) {
        // Tables pasted from MS Office are stored as raw HTML outside Quill's blot
        // tree. instance.option('value') only reads blots and misses raw table nodes,
        // so valueChanged never syncs the table into the signal. Read directly from
        // quill.root.innerHTML (the true DOM) and update the signal before opening.
        const editor = this.inspectorRemarksEditor();
        if (editor?.instance) {
            const quill = editor.instance.getQuillInstance();
            if (quill?.root) {
                this.currentInspectorRemarks.set(quill.root.innerHTML);
            }
        }
        let inspectorRemarksElement: ZoomElementDataType = {
            "id":            id,
            "dataSource":    this,
            "bindValue":     'currentInspectorRemarks',
            "ngChangeEvent": this.instructionRemarksEdited.bind(this),
        };
        this.zoomMemoFormComponent.loadComponent().then(element => {
            element.openZoomMemoForm(inspectorRemarksElement, this.lang().INSPECTOR_REMARKS);
        })
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.inspectDetails() && this.domain.inspectDetails().ipRec && this.domain.lockedSn() != this.domain.inspectDetails().ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails().ipRec.ipsn);
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.traceableView1(), this.traceableView2(), this.nonTraceableView1(), this.nonTraceableView2(), this.nonTraceableView3() ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
    }

    isCreateNcDisabled() {
        return this.isCreateNcDisable() || !this.traceableRecord() || this.getSelectedMrbSerials().length == 0;
    }

    getSelectedMrbSerials () {
        let serials = [];
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        if (dataGrid) {
            let selectedSerials = dataGrid.getSelectedRowsData();
            for (let serial of selectedSerials) {
                if (serial.mrpStatus == 'N' && !serial.childNcsn) {
                    serials.push(serial);
                }
            }
        }
        return serials;
    }

    validateSerialNumForNC(mrbSerials, uniqueCriteriaList, instructionsList) {
        let failedSerials = [];
        let checkCriteriaForSerialNumbers = [];
        if(this.inspectionData.ipTypeObj.requireSerialMeasurements === "T") {
            checkCriteriaForSerialNumbers = this.selectedCriteria.filter(criteria => {
                return criteria.measurementType === "V";
            })
        }
        if(checkCriteriaForSerialNumbers.length > 0) {
            mrbSerials.forEach(serial => {
                // TWJ-4901 issue is one or the other serial numbers when trace by is lot could be null or blank string
                let index = checkCriteriaForSerialNumbers.findIndex(row => ((row.serialNumber === serial.serialNum) || ((row.serialNumber == null || row.serialNumber == "") && (serial.serialNum == null || serial.serialNum == ""))));
                if (index < 0) {
                    failedSerials.push(serial.serialNum);
                }
            });
        }
        if (failedSerials.length > 0) {
            let warningMessage = this.getVariMessage('ONE_OR_MORE_SERIAL_NUMBERS_NOT_ASSOCIATED_TO_FAILED_CRITERIA_CODE');
            warningMessage += "\n";
            failedSerials.forEach(serial => warningMessage += "\n" + serial);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createNC(uniqueCriteriaList, instructionsList, true);
                    }
                });
        } else {
            this.createNC(uniqueCriteriaList, instructionsList, true);
        }
    }

    openUidForm () {
        let dataGrid = this.ipInspectResultGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for (let row of selectedRows) {
            if (!row.serialNum) {
                return;
            }
        }
        let mappedRows = selectedRows.map(row => lodash.cloneDeep(row));
        for (let row of mappedRows) {
            row.partNumber = this.domain.inspectDetails().ipRec.partNumber;
            row.serialNumber = row.serialNum;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
        }
        setTimeout(() => {
            this.tipUidFormComponent()?.openUidForm(this, selectedRows, true);
        }, 0);
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        let serialMap = new Map();
        for (let row of this.ipInspectResultGridData()) {
            serialMap.set(row.serialNum, row);
        }
        for (let row of rows) {
            let rowPart = {
                "storedUid":       row.storedUid,
                "rawUid":          row.rawUid,
                "concatenatedUid": row.concatenatedUid,
                "uidConfirmed":    row.uidConfirmed,
                "whoConfirmed":    row.whoUidConfirmed,
                "dateConfirmed":   row.dateUidConfirmed
            };
            let foundRow = serialMap.get(row.serialNumber);
            if (foundRow) {
                lodash.merge(foundRow, rowPart);
            }
        }
        this.saveIpRecord();
    }

    requirePassFailValidation(rows: InspectionCriteriaDTO[]) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        let failedcriteriaCodes = new Set<string>();

        for (var i = 0; i < rows.length; i++) {
            if ((rows[i].passQty + rows[i].failQty) < rows[i].sampleSize) {
                failedcriteriaCodes.add(rows[i].critCode);
            }
        }
        return failedcriteriaCodes;
    }

    showIpAuditTrails(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail('IP', this.domain.inspectDetails().ipRec.ipsn,  this.domain.inspectDetails().ipRec.businessUnit);
            });
    }

    updateDmWhereUsedList(): void {
        let attachmentBarComponent = this.traceableRecord() ? this.inspectorRemarksAttach() : this.inspectorRemarks();
        const settings = attachmentBarComponent.settings();
        this.inspectorRemarksAttachSettings.update(() => ({
            ...settings,
            prevAttachGrp: this.prevInspectorsAttachGrp,
            attachmentGrp: this.inspectionData.ipRec.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ipSelectRow()?.partNumber, null, "Inspector Remarks", this.domain.ipSelectRow()?.ipsn)
        }));

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.inspectorRemarksAttachSettings()],
            attachmentBarComponent.attachmentService,
            attachmentBarComponent.lang()
        );
    }

    resetTraceableIpQuantitiesAndActionCode(): void {
        let currentOpenQuantity: number = 0;
        this.ipInspectResultGridData().forEach(item => {
            if(this.acceptedIpTransactPkList.includes(item.ipTransactPk)) {
                item.mrpStatus = 'O';
                currentOpenQuantity = currentOpenQuantity + item.quantity;
                this.domain.inspectDetails().ipRec.qtyAccepted -= item.quantity;
            }
        });
        this.calculateOpenQuantity();
    }
}
