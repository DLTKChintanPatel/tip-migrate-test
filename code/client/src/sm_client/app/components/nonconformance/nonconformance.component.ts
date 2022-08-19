// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from '../../common/dataservice/dataService';
import { NotificationService } from '../../common/notification/notification.svc';
import { StateInfoService } from '../../common/stateInfoService/stateInfoService.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import NonconformanceDomain from './nonconformance.domain';
import NonconformanceService from './nonconformance.service';
import { NonconformanceCommonController } from './nonconformanceCommon.controller';
import $log from 'hlog';
import { pwAdminRequestDTO } from '../../common/dataservice/dto/pwAdminRequestDTO.model';
import lodash from 'lodash';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { isNullOrUndefined, isNullOrEmpty, objectIsEmpty, isNullOrEmptyString } from '../../utils/objectUtils';
import { CustomElementGetRequestDTO } from '../../common/dataservice/dto/customElementGetRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from '../../common/dataservice/dto/memoResponseDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateDetailedToDate, frmtDateToDate } from '../../utils/dateUtils';
import { NcCustomData } from '../../common/dataservice/domain/ncCustomData.model';
import { TipQaUiElement, TipQaUiElementId } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { CustomElementDTO } from '../../common/dataservice/dto/customElementDTO.model';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { SaveLabelDataRequestDTO } from '../../common/dataservice/dto/saveLabelDataRequestDTO.model';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { EmailDataType, TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NcReportRequestDTO } from '../../common/dataservice/dto/ncReportRequestDTO.model';
import { VendorContactInfoRequestDTO } from '../../common/dataservice/dto/vendorContactInfoRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { NonconformanceGetRequestDTO } from '../../common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
import { GridComponent, gridDoubleClick } from '../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { NcReverseRequestDTO } from '../../common/dataservice/dto/ncReverseRequestDTO.model';
import { GApprGroupsToLoginRel } from '../../common/dataservice/domain/gApprGroupsToLoginRel.model';
import { Nonconform } from '../../common/dataservice/domain/nonconform.model';
import { ReassignNcRequestDTO } from '../../common/dataservice/dto/reassignNcRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TraceableElementDTO } from '../../common/dataservice/dto/traceableElementDTO.model';
import { NonconformSplitTraceRequestDTO } from '../../common/dataservice/dto/nonconformSplitTraceRequestDTO.model';
import { NonconformSplitLetterRequestDTO } from '../../common/dataservice/dto/nonconformSplitLetterRequestDTO.model';
import { NcTypeExtDTO } from '../../common/dataservice/dto/ncTypeExtDTO.model';
import { NcKeyDataDTO } from '../../common/dataservice/dto/ncKeyDataDTO.model';
import Query from "devextreme/data/query"
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from '../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { NcTypeSetupDomain } from './ncAdministration/ncTypeSetup/ncTypeSetup.domain';
import { NcCustomDataGetRequestDTO } from '../../common/dataservice/dto/ncCustomDataGetRequestDTO.model';
import { AttachmentModuleName } from '../baseComponent.controller';
import { NcCustomDataSaveRequestDTO } from '../../common/dataservice/dto/ncCustomDataSaveRequestDTO.model';
import { NcCustomElementDataDTO } from '../../common/dataservice/dto/ncCustomElementDataDTO.model';
import { tfToBoolean } from '../../utils/tipUtils';
import { EnableCustomDataCaptureRequestDTO } from '../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { ElementSpecificDataDTO } from '../../common/dataservice/dto/elementSpecificDataDTO.model';
import { NcCreateAndUpdateRequestDTO } from '../../common/dataservice/dto/ncCreateAndUpdateRequestDTO.model';
import { StepOrderFindFormComponent, StepOrderFindFormEventType } from '../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { SerialAssignFindFormComponent, SerialAssignFindFormEventType } from '../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component';
import { NclineListDTO } from '../../common/dataservice/dto/nclineListDTO.model';
import { NcLineDDTO } from '../../common/dataservice/dto/ncLineDDTO.model';
import { NcPwadminExt } from '../../common/dataservice/domain/ncPwadminExt.model';
import { BaseNonconformanceDTO } from '../../common/dataservice/dto/baseNonconformanceDTO.model';
import { PurchasingDetailRequestDTO } from '../../common/dataservice/dto/purchasingDetailRequestDTO.model';
import { PurchasingDetailReceipt } from '../../common/dataservice/domain/purchasingDetailReceipt.model';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { GetUpperLevelForUpdateFromNcRequestDTO } from '../../common/dataservice/dto/getUpperLevelForUpdateFromNcRequestDTO.model';
import { SnUpperLevel } from '../../common/dataservice/domain/snUpperLevel.model';
import { UpdateTraceableConfigurationFromNcRequestDTO } from '../../common/dataservice/dto/updateTraceableConfigurationFromNcRequestDTO.model';
import { NcBaseDTO } from '../../common/dataservice/dto/ncBaseDTO.model';
import { NcTaskPlanTemplateResponseDTO } from '../../common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model';
import { CaVoidDataResponseDTO } from '../../common/dataservice/dto/caVoidDataResponseDTO.model';
import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
import { NCTypeTaskPLanTemplateRequestDTO } from '../../common/dataservice/dto/nCTypeTaskPLanTemplateRequestDTO.model';
import { NcTypeTaskPlanTemplate } from '../../common/dataservice/domain/ncTypeTaskPlanTemplate.model';

class processReportType implements NcReportRequestDTO {
	letters?: string[];
	reportType?: string;
    reportOption?: string;
    useEmail?: boolean;
    printRelatedAttachments?: boolean;
    showSqlQueryOnReport?: boolean;
    includePopUpInformation?: boolean;
    headerImage?: boolean;
    showSubassy?: boolean;
    includeSerials?: boolean;
    includeNonSerials?: boolean;
    onlySelectedLines?: boolean;
    customerReportable?: boolean;
    ncLabelVersion?: number;
    selectedLetters?: string[];
}
type ncAuditTrailCustomDataParam = {screenName: string, tableName: string, auditTrailIndex: number, selectedAuditRecord: any}
@Component({
	selector: 'nonconformance',
	templateUrl: './nonconformance.html'
  })
export class NonconformanceComponent extends NonconformanceCommonController  implements OnInit, OnDestroy, AfterViewInit {

	ncTypeListGridContainer: string;
	ncTypeListGenericName: string;
    ncTypeListGridConfig: TipGridConfig<any>;
    ncTypeListGridHelper: GridHelper;
	purchasingDetailGridContainer: string;
	purchasingDetailGenericName: string;
    purchasingDetailGridConfig: TipGridConfig<PurchasingDetailReceipt>;
    purchasingDetailGridHelper: GridHelper;
	ncLetterListGridContainer: string;
	ncLetterListGenericName: string;
    ncLetterListGridConfig: TipGridConfig<NcLineDDTO>;
    ncLetterListGridHelper: GridHelper;
	ncCaTypeGridContainer: string;
	ncSubscriptionGridContainer: string;
	keyDataGridContainer: string;
	forceReassignContainer: string;
	splitGridContainer: string;
	splitLetterContainer: string;
	ncTypeListGridData: NcTypeExtDTO[] = [];
	ncSubscriptionGridData: any = [];
	ncSubscriptionGridConfig: any = null;
	ncSubscriptionModified: boolean = false;
	ncSubscriptionModifiedRow: any = null;
	ncSubscriptionSavedRow: any = null;
	keyDataGridConfig: TipGridConfig<NcKeyDataDTO> = null;
	keyDataGridData: NcKeyDataDTO[] = [];
	keyDataCurrentData: NcKeyDataDTO[] = [];
	keyDataOriginalData: NcKeyDataDTO[] = [];
	keyDataModified: boolean = false;
	keyDataModifiedRow: NcKeyDataDTO = null;
	keyDataSavedRow: NcKeyDataDTO = null;
	letterDataGridConfig: any = null;
	auditCustomElementDataObj: any = {};
	focusId: TipQaUiElementId = null;
	auditCustomElementDataListByAuditIndex: Map<number, NcCustomData[]> = new Map();
	subscriptionIdentifiers: any = [];
	ncWorkflowUpdated: boolean = false;
	includePopUpInfoDisable: boolean = false;
	printRelAttachDisable: boolean = false;
	useSupEmailDisable: boolean = true;
	partNumberMRUValues: string[];
	reportTypeList: any = [];
	reportTypeDisable: boolean = false;
	processReport: processReportType;
	auditCustomElementListByScreenName: Map<string, TipQaUiElement[]> = new Map();
	auditCustomElementListByAuditIndex: any;
	isFromNcUIConfig: boolean;
	customElementData: any;
    ncProcessReport: any;
    showSqlDisable: boolean;
    doExtendChecks: boolean;
    isWorkflowManaged: boolean;
    documentReversalAskComments: boolean;
    labelType: string;
    letterLists: any;
    filterNcTypeProccessReportListBystatus: any;
    documentReversalNcStatus: string;
    documentReversalCommentModel: string;
    reassignComments: string;
    forceReassignGridData: GApprGroupsToLoginRel[];
    forceReassignGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    ncType: any;
    defaultContacts: any[];
    thisContext: any;
    canSplitBySerial: boolean;
    canSplitByLot: boolean;
    canSplitByLetter: boolean;
    splitBySerial: boolean;
    splitByLot: boolean;
    splitByLetter: boolean;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    splitSelectCount: number;
    splitLabel: string;
    splitGridData: TraceableElementDTO[];
    splitGridConfig: TipGridConfig<TraceableElementDTO>;
    splitLetterConfig: TipGridConfig<any>;
    splitLetterData: any[];
    letterValues: string[];
    disabledValues: string[];
    deselecting: boolean;
    splitToSingle: string;
    keyDataNcsn: number;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    NCDrawerView: TipQaUiElement[];
    popupView: TipQaUiElement[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    nctypesetupdomain: NcTypeSetupDomain;
    customDataDivArray: TipQaUiElementId[];
    customElementMemoUpdating: boolean;
    customElementDataByLetter: Map<string, any>;
    validData: boolean;
    saveCustomDataFromOtherModule: boolean;
    isWorkflowReadOnly: boolean;
    currentWorkflow: any;
    originalNCDrawerView: TipQaUiElement[];
    ncDiscDesc: string;
    ncDispInst: string;
    ncLetterListGridData: NcLineDDTO[];
    currentSelectedNcLetter: NcLineDDTO;
    ncDispInstAttachmentSettings: TipAttachmentSettings;
    ncDiscDescAttachmentSettings: TipAttachmentSettings;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    @ViewChild(TipSfeClockComponent) tipSfeClockComponent: TipSfeClockComponent;
    @ViewChild('ncTypeGrid') ncTypeGrid: GridComponent;
    @ViewChild('forceReassignGrid') forceReassignGrid: GridComponent;
    @ViewChild('splitLetterGrid') splitLetterGrid: GridComponent;
    @ViewChild('splitGrid') splitGrid: GridComponent;
    @ViewChild('modifyKeyDataGrid') modifyKeyDataGrid: GridComponent;
    @ViewChild('purchasingDetailGrid') purchasingDetailGrid: GridComponent;
    @ViewChild('ncLetterListGrid') ncLetterListGrid: GridComponent;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild('ncDiscDescHtmlEditor') ncDiscDescCommentsContainer: DxHtmlEditorComponent;
    @ViewChild('ncDispInstHtmlEditor') ncDispInstContainer: DxHtmlEditorComponent;
    @ViewChild('refToMemoTextHtmlEditor') refToMemoTextContainer: DxHtmlEditorComponent;
    isWorkflowEnabled: boolean;
    workFlowStepFind: string;
    purchasingDetailsData: PurchasingDetailReceipt[];
    refToMemoText: string;
    ncData: NonconformanceDTO;
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    stepOrderFindForm = new LazyLoadedChildHelper<StepOrderFindFormComponent>();
    @ViewChild(StepOrderFindFormComponent) set stepOrderFindFormInit(element: StepOrderFindFormComponent) {
        this.stepOrderFindForm.componentSetter(element)
    }
    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set serialAssignFindFormInit(element: SerialAssignFindFormComponent) {
        this.serialAssignFindForm.componentSetter(element)
    }
    
    constructor(public dataService: DataService, public uiRouter: UIRouter,
        public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public nonconformanceService: NonconformanceService, public stateInfoService: StateInfoService) {
		super('nonconformance', dataService, uiRouter, domain, tipSharedService, notificationService, nonconformanceService, stateInfoService);

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        if (this.getValidPrevUrls().includes(this.stateInfoService.getPreviousState())) {
            this.savePreviousState();
        }

        this.notificationService = notificationService;
        this.ncTypeListGridContainer = this.enums.NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeListGenericName = this.enums.NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncCaTypeGridContainer = "ncCaTypeGridContainer";
        this.ncSubscriptionGridContainer = 'ncSubscriptionGridContainer';
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.forceReassignContainer = 'forceReassignContainer';
        this.splitGridContainer = 'splitGridContainer';
        this.splitLetterContainer = 'splitLetterContainer';
        this.subscriptionIdentifiers = [];
        this.thisContext = this;
        if (!this.vari) {
            this.initLanguage();
        }
        this.ncWorkflowUpdated = false;

        // Needed for NC Report
        this.reportTypeList = [];
        this.reportTypeDisable = false;
        this.processReport = {
            'reportType': '',
			letters: []
        };
        
        this.initModals();
        this.validateUnAuthorizedAccess('NCfrmNcProcess65');
    }
    
    ngOnInit(): void {
        this.getPwAdmin();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
		this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
		this.subscribeToEventQueueService(this.domain, "CUSTOM_DATE_TIME_MODIFIED", () => {
			this.dataModified();
		});
    }
    
    ngAfterViewInit() {
        this.ncTypeListGridHelper = new GridHelper(this.dataService, this.ncTypeListGridContainer, this.ncTypeListGenericName, this.ncTypeGrid.getGridInstance());
        this.purchasingDetailGridHelper = new GridHelper(this.dataService, this.purchasingDetailGridContainer, this.purchasingDetailGenericName, this.purchasingDetailGrid.getGridInstance());
        this.ncLetterListGridHelper = new GridHelper(this.dataService, this.ncLetterListGridContainer, this.ncLetterListGenericName, this.ncLetterListGrid.getGridInstance());
        this.setEditorConfigDocRev();
    }

    ngOnDestroy(): void {
    }

	getValidPrevUrls(): string[] {
		return [ "/sfetcmanageindenturenc",  "/sfetcmanageindentureconfig", "/nontraceableresult",
			"/traceableresult", "/dmparentdocument", "/assetrepairformview",
			"/traceableelementtransactionsformview", "/sfeipinspectresult"];
	}

    savePreviousState(): void {
        this.domain.previousState = this.stateInfoService.getPreviousState();
    }

    initModals (): void {
        // $('#ncSubscriptionModal').find('.modal-content').resizable({ "minWidth": 600, "handles": 'e' });
        // $('#workflowModal').find('.modal-content').resizable({ "minWidth": 600, "handles": 'e' });
    }

    getPwAdmin(): void {
        if (this.objectIsEmpty(this.domain.getPwAdmin())) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.nonconformanceService.getNcPwAdmin(params)
                .subscribe(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setPwAdmin(data.ncPwAdmin);
                        this.getCAPwAdmin();
                    }
                });
        }
    }

    getCAPwAdmin(): void {
        if (this.objectIsEmpty(this.domain.caPwAdmin)) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.nonconformanceService.getCaPwAdmin(params).subscribe(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.caPwAdmin = data.caPwadmin;
                }
            });
        }
    }

	populateDataSegmentsForAudit(param: ncAuditTrailCustomDataParam): void {
        param.screenName = this.getScreenNameByTableNameForAudit(param.tableName);
        let selectedAuditRecord = param.selectedAuditRecord;
        let elementIdList = [];
        if (this.auditCustomElementListByScreenName && this.auditCustomElementListByScreenName.get(param.screenName)) {
            elementIdList = this.auditCustomElementListByScreenName.get(param.screenName).map(element => element.elementId);
        }

        this.loadAuditCustomElementsData(param).then(() => {
            let customElementsData: NcCustomData[] = [];
            elementIdList.forEach(elementId => {
                let maxDataSegmentDocRevision = Math.max.apply(Math, this.auditCustomElementDataListByAuditIndex.get(param.auditTrailIndex).map(element => {
                    return (
                        element.elementId != elementId ||
                        element.docRevision > selectedAuditRecord.revision ||
                        (element.ncLetter ? element.ncLetter != selectedAuditRecord.ncLetter : false) ||
                        (element.lineNumber ? element.lineNumber != selectedAuditRecord.lineNumber : false)
                    ) ? -1 : element.docRevision;
                }));

                if (maxDataSegmentDocRevision && maxDataSegmentDocRevision != -1) {
                    let segmentListByCurrentElementId: NcCustomData[] = this.auditCustomElementDataListByAuditIndex.get(param.auditTrailIndex).filter(element => {
                        return (
                            element.elementId == elementId &&
                            element.docRevision == maxDataSegmentDocRevision &&
                            (element.ncLetter ? element.ncLetter == selectedAuditRecord.ncLetter : true) &&
                            (element.lineNumber ? element.lineNumber == selectedAuditRecord.lineNumber : true)
                        );
                    });

                    let maxDataSegmentRevision = Math.max.apply(Math, segmentListByCurrentElementId.map(element => element.revision));
                    segmentListByCurrentElementId = segmentListByCurrentElementId.filter(element => element.revision == maxDataSegmentRevision);

                    if (segmentListByCurrentElementId.length > 0) {
                        customElementsData.push(segmentListByCurrentElementId[0]);
                    }
                }
            });

            this.auditCustomElementDataObj = {};
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.auditCustomElementListByAuditIndex[param.auditTrailIndex]);
            this.assignAuditCustomDataToElement(customElementsData, param.auditTrailIndex);
        });
    }

    loadAuditCustomElements(): Promise<boolean> {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.domain.ncType.ncTypePk,
            "moduleRev":    this.domain.ncType.typeRev,
            "moduleSn":     this.domain.headerInfo.ncsn,
            "businessUnit": this.domain.ncData.businessUnit,
            "moduleName":   "NC"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.nonconformanceService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
					return false;
                } else {
                    if (data.elements && data.elements.length > 0) {
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
							
                            let elementToView: TipQaUiElement = this.prepareElementToDisplay(data.elements[i], true, true);
                            if (!this.auditCustomElementListByScreenName.has(data.elements[i].screenName)) {
                                this.auditCustomElementListByScreenName.set(data.elements[i].screenName, []);
                            }
                            this.auditCustomElementListByScreenName.get(data.elements[i].screenName).push(elementToView);
                        }
                    }
					return true;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    loadAuditCustomElementsData(param: ncAuditTrailCustomDataParam): Promise<boolean> {
        let elementIdList = [];
        if (this.auditCustomElementListByScreenName && this.auditCustomElementListByScreenName[param.screenName]) {
            elementIdList = this.auditCustomElementListByScreenName[param.screenName].map(element => element.elementId);
            this.auditCustomElementListByAuditIndex[param.auditTrailIndex] = lodash.cloneDeep(this.auditCustomElementListByScreenName[param.screenName]);
        }

        if (this.auditCustomElementDataListByAuditIndex.get(param.auditTrailIndex) &&
            this.auditCustomElementDataListByAuditIndex.get(param.auditTrailIndex).length > 0) {
            return Promise.resolve(true);
        }

        if (param.selectedAuditRecord && param.selectedAuditRecord.ncsn && elementIdList.length > 0) {
            let requestParams = {
                "elementId":    elementIdList,
                "screenName":   param.screenName,
                "ncsn":         param.selectedAuditRecord.ncsn,
                "businessUnit": param.selectedAuditRecord.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getSavedCustomElementAuditDataForNc(requestParams)).then(data => {
                let message = data.message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
					return false;
                } else {
                    if (data.customElementsData) {
                        for (let i = 0; i < data.customElementsData.length; ++i) {
                            if (isNullOrUndefined(data.customElementsData[i].docRevision)) {
                                data.customElementsData[i].docRevision = 0;
                            }
                        }
                        this.auditCustomElementDataListByAuditIndex.set(param.auditTrailIndex, data.customElementsData);
                    } else {
                        this.auditCustomElementDataListByAuditIndex.set(param.auditTrailIndex, []);
                    }
					return true;
                }
            });
        } else {
            this.auditCustomElementDataListByAuditIndex.set(param.auditTrailIndex, []);
            return Promise.resolve(true);
        }
    }

    assignAuditCustomDataToElement(dataFromDb: NcCustomData[], auditTrailIndex: number): void {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.auditCustomElementListByAuditIndex[auditTrailIndex].length; j++) {
                    if (dataFromDb[i].elementId == this.auditCustomElementListByAuditIndex[auditTrailIndex][j].elementId) {
                        switch (this.auditCustomElementListByAuditIndex[auditTrailIndex][j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.auditCustomElementDataObj[dataFromDb[i].elementId] = data.text;
                                    });
                                } else {
                                    this.auditCustomElementDataObj[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp && this.auditCustomElementListByAuditIndex[auditTrailIndex][j].attachmentSettings) {
                                    this.copyAttachmentFromSourceModuleToDestModule("NC", dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                        "NC", this.userData.businessUnit).then(data => {
                                        this.auditCustomElementListByAuditIndex[auditTrailIndex][j].attachmentSettings.attachmentGrp = data;
                                    });
                                }
                                break;
                            case 'number':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.auditCustomElementDataObj[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.auditCustomElementDataObj[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.auditCustomElementDataObj[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(element: CustomElementDTO, isFieldsReadOnly: boolean, isForAuditTrail?: boolean): TipQaUiElement {
		let elementToView: TipQaUiElement;
        elementToView.id = element.elementId;
        elementToView.carryForwardData = (element.carryForwardData == "T") ? true : false;
        elementToView.isRequired = element.isRequired === "T" ? true : false;

        if (this.name == "ncIdentification") {
            elementToView.isLocked = element.isLocked === "T" ? true : false;
            elementToView.canFlowOver = element.canFlowOver === "T" ? true : false;
            //copy original value for isLocked and canFlowOver
            elementToView.orignalIsLocked = element.isLocked === "T" ? true : false;
            elementToView.orignalCanFlowOver = element.canFlowOver === "T" ? true : false;
        }

        if (this.isFromNcUIConfig) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                // TODO MIGRATION: this.updateNcType(this); 
            };
        }
        elementToView.isRequiredIconVisible = true;
        if (this.name == "ncIdentification") {
            elementToView.isFlowOverIconVisible = true;
            elementToView.isLockIconVisible = true;
            if (elementToView.elementType === 'receiverInterface') {
                elementToView.isFlowOverIconVisible = false;
                elementToView.isRequiredIconVisible = false;
                elementToView.canFlowOver = false;
                elementToView.isRequired = false;
                elementToView.maxlength = 50;
            }
        }
        elementToView.mruCapable = element.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldsReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        //Convert String to JSON object
        if (element.attributes) {
            let lData = JSON.parse(element.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = element.elementId;
        elementToView.bindValue2 = element.elementId + 'ev2';
        elementToView.bindValue3 = element.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            if (isForAuditTrail == true) {
                this.auditCustomElementDataObj[elementToView.bindValue] = elementToView.defaultSelectedOption;
            } else {
                
                this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
            }
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            //TODO MIGRATION elementToView.attachmentSettings = this.getAttachmentSettings(isFieldsReadOnly);
            elementToView.attachmentSaveEvent = this.dataModified.bind(this);
        }

		return elementToView;
    }

    getScreenNameByTableNameForAudit(tableName: string): string {
		let nameMap = {
			"NonconformHist":	"ncIdentification",
			"NclineHist": 		"ncDiscrepancy",
			"NclineDHist": 		"ncDisposition",
			"NclineCHist": 		"ncCauseCorrectiveAction",
			"NclineClsHist": 	"ncClosure"
		}
		return lodash.get(nameMap, tableName, "");
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'NC',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.nonconformanceService.getMemoText(ncParams)).then(data => {
            return data ? data : null;
        });
    }

    setReassignButton(): void {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncRecord &&
            this.domain.getNcData().ncRecord.ncStatus != 'VD' &&
            this.domain.getNcData().ncRecord.ncStatus != 'CLS' &&
            this.domain.relatedNcTypeAllowsEdit);
    }

    canSupEmail(): boolean {
        let res = false;
        if (this.processReport) {
            if (this.domain.pwAdmin && this.domain.pwAdmin.allowMassEmail === 'T' &&
                    this.ncProcessReport && this.ncProcessReport.ncEnableSupEmailDest === 'T' &&
                    this.processReport && this.processReport.reportOption === "selectedNc" &&
                    this.checkMultipleRecordsWithSameSupplierSelected())  {
                res = true;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return res;
    }

    checkMultipleRecordsWithSameSupplierSelected(): boolean {
        return this.domain.allSelectedListRows.length > 1 &&
            !this.domain.allSelectedListRows.some(record =>
                record.ncSupplier != this.domain.allSelectedListRows[0].ncSupplier
                || record.siteCode != this.domain.allSelectedListRows[0].siteCode);
    }

    useSupplierEmailChanged(): void {
        if (this.processReport && this.processReport.useEmail) {
            this.printRelAttachDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.showSqlDisable = true;
            this.processReport.showSqlQueryOnReport = false;
        } else {
            this.printRelAttachDisable = false;
            this.showSqlDisable = false;
        }
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurNc',
            'includePopUpInformation': false,
            'printRelatedAttachments': false,
            'showSqlQueryOnReport':    false,
            'useEmail':                false,
            'headerImage':             true,
            'showSubassy':             true,
            'includeSerials':          true,
            'includeNonSerials':       true,
            'onlySelectedLines':       false,
            'customerReportable':      false
        };
        this.ncReportOptionChanged();
        this.processReport.letters = [];
        if (this.domain.ncData && this.domain.ncData.ncline && this.domain.ncData.ncline.length > 0) {
            this.processReport.letters = this.domain.ncData.ncline.map(item => item.ncLetter);
        }
        showModal('#processReport')
    }

    handlePrintLabelOption(): void {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            showModal('#ncLabel')
            if (!this.labelType) {
                this.labelType = "v1";
            }
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData(): void {
        if (!this.validateRequestData()) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].INVALID_REQUEST, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let ncDfctCSVData = this.prepParamsForCsv();
        let params: SaveLabelDataRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "ncDfctCSVData": ncDfctCSVData
        };

        this.nonconformanceService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].NC_DFCT_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv() {
        return {
            "ncnumber":       this.domain.ncData.ncRecord.ncnumber,
            "ncPn":           this.domain.ncData.ncRecord.ncPn,
            "partDesc":       this.domain.ncData.ncRecord.ncPnDesc,
            "ncPo":           this.domain.ncData.ncRecord.ncPo,
            "ncQtyNc":        this.domain.ncData.ncRecord.ncQtyNc,
            "loginid":        this.domain.ncData.ncRecord.ncWhoResp,
            "ncSummary":      this.domain.ncData.ncRecord.ncSummary,
            "ncReferenceDoc": this.domain.ncData.ncRecord.ncReferenceDoc,
        };
    }

    createCsv(): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'nc/downloadCSV', fields: JSON.stringify(this.prepParamsForCsv())});
        });
    }

    downloadReport(reportType: string): void {
        if (this.validateRequestData()) {
            let fields = this.prepParamsForReport();
            this.confirmDownload().then( proceed => {
                if (proceed) {
                    this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'nc/get' + reportType, fields: fields});
                }
            });
        }
    }

    confirmDownload(): Promise<boolean> {

        let ncsnList = [];
        if (this.processReport.reportOption == "selectedNc") {
            let selectedRows = this.domain.allSelectedListRows;
            ncsnList = selectedRows.map(item => item.ncsn);
        } else if (this.processReport.reportOption == "allNcInCq") {
            ncsnList = this.domain.ncResults.map(item => item.ncsn);
        }

        if (ncsnList.length > 10) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].MAX_10_REPORT_ARE_ALLOWDED, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve(true);
        } else if (ncsnList.length >= 2) {
            return this.tipSharedService.messageDialogBoxService.show(this.vari[0].GENERATE_REPORT_WARNING, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return true;
                } else {
                    return false;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    validateRequestData(): boolean {
        let isValid = true;
        if (!this.domain.headerInfo.ncsn || !this.userData.businessUnit) {
            $log.info("Select Nonconformance before continue.");
            isValid = false;
        }
        return isValid;
    }

    emailReport(): void {
        this.confirmDownload().then( proceed => {
            if (proceed) {
                if (this.processReport.useEmail) {
                    this.getVendorContactAndSend();
                } else {
                    this.tipEmailReportComponent.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: this.prepParamsForReport()});
                }
            }
        });
    }

    prepParamsForReport(): NcReportRequestDTO {
        this.processReport.ncLabelVersion = this.labelType == "v2" ? 2 : 1;
        let params: NcReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "selectedCurNc") {
            params.ncsnList = [];
            if (this.domain.headerInfo.ncsn) {
                params.ncsnList.push(this.domain.headerInfo.ncsn);
            }
        } else if (this.processReport.reportOption == "selectedNc") {
            let selectedRows = this.domain.allSelectedListRows;
            params.ncsnList = selectedRows.map(item => item.ncsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.ncsn = this.domain.headerInfo.ncsn;
        } else {
            params.ncsnList = this.domain.ncResults.map(item => item.ncsn);
        }
        params.ncsn = this.domain.headerInfo.ncsn;
        return params;
    }

    ncReportOptionChanged(): void {
        console.log("ncReportOptionChanged");
        this.reportTypeList = [];
        this.processReport.reportType = '';
        this.processReport.onlySelectedLines = false;
        if (this.processReport.reportOption == "listOfAllNc") {
            this.reportTypeDisable = true;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = true;
        } else if (this.processReport.reportOption == "selectedCurNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "allNcInCq") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "selectedNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        }
        this.useSupplierEmailChanged();
    }

    setNcTypeToNcProcessReportType(): void {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.ncProcessTypeList == null || this.domain.ncProcessTypeList.length < 1) {
            this.nonconformanceService.getNcProcessReportTypeList(params).subscribe(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempNcProcessTypeList = [];
                    if (data.processReportList) {
                        tempNcProcessTypeList = data.processReportList.sort((a, b) => a.ncRptTypeOrder - b.ncRptTypeOrder);
                    }
                    this.domain.ncProcessTypeList = tempNcProcessTypeList;
                    if (this.domain.ncTypeToNcProcessReportList == null || this.domain.ncTypeToNcProcessReportList.length < 1) {
                        this.nonconformanceService.getNcTypeToNcProcessReportType(params).subscribe(data => {
                            console.log(data);
                            if (data.message) {
                                let warningMessage = data.message;
                                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.ncTypeToNcProcessReportList = data.ncTypeToNcProcessReportList;
                                this.filterReportSetup();
                            }
                            let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
                            this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
                        });
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup(): void {
        let selectedNcType = [];
        if (this.processReport.reportOption == "selectedCurNc") {
            selectedNcType.push(this.domain.ncData.ncType);
        } else if (this.processReport.reportOption == "selectedNc") {
            selectedNcType = this.domain.allSelectedListRows.map(item => item.ncType);
        } else {
            selectedNcType = this.domain.ncResults.map(item => item.ncType);
        }

        this.filterNcTypeProccessReportListBystatus = this.domain.ncProcessTypeList;
        for (let i = 0; i < this.domain.allSelectedListRows.length; i++) {
            this.checkNcReportStyleAvailableAtStatus(this.domain.allSelectedListRows[i].ncStatus);
        }

        let reportTypeRelList = this.domain.ncTypeToNcProcessReportList
            .filter(item => selectedNcType.includes(item.ncType))
            .map(item => item.ncRptType);

        this.reportTypeList = this.filterNcTypeProccessReportListBystatus.map(item => item.ncRptType);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.ncProcessReportTypeChanged();
    }

    checkNcReportStyleAvailableAtStatus (ncStatus: string): void {
        let statusToReportMap = {
            "NEW": "allowReportNew", "SPR": "allowReportSpr", "WPD": "allowReportWpd", "WCA": "allowReportWca", "WD": "allowReportWd",
            "WA": "allowReportNew", "WCL": "allowReportSpr", "CLS": "allowReportWpd", "VD": "allowReportWca"
        }
        this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item[statusToReportMap[ncStatus]] === 'T');
    }

    ncProcessReportTypeChanged(): void {
        console.log('NC Process Setup Changed');
        let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
        this.ncProcessReport = processReportSetup ? processReportSetup : {};
        //this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
        this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
    }

    clearSelectedLetterAndLine(): void {
        this.domain.currentSelectedLine = "";
        this.domain.currentSelectedLetter = "";
    }

    getVendorContactAndSend(): void {
        let params: VendorContactInfoRequestDTO = {
            "supplier":     this.domain.allSelectedListRows[0].ncSupplier,
            "siteCode":     this.domain.allSelectedListRows[0].siteCode,
            "contactType":  this.ncProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.nonconformanceService.getVendorContactInfoForMassEmail(params)
            .subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData: EmailDataType = {
                        "emailTo":      this.ncProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.ncProcessReport.ncHeaderSubject,
                        "bodyHeader":   this.ncProcessReport.ncHeaderMessage,
                        "emailFrom":    this.ncProcessReport.ncHeaderFrom
                    };
                    this.tipEmailReportComponent.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: this.prepParamsForReport()}, emailData);
                }
            } );
    }
    
    isEditingRecord(): boolean {
        return (this.domain.currentGridResults && (this.domain.isNcUpdating || this.domain.isNcCreating));
    }

    allowPrev(): boolean {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    allowReverse(): boolean {
        let row = this.domain.getSelectedListRow();
        if (!row || this.domain.isNCOnHold()) {
            return false;
        }
        if (this.domain.ncData && this.domain.lockedByOther) {
            return false;
        }
        if (row.ncStatus === 'NEW' || row.ncStatus === 'VD') {
            return false;
        }
        if ((this.domain.getPwAdmin().alwRvrsRvsCls !== 'T' || (this.domain.ncData && this.domain.ncData.ncTypeObject && this.domain.ncData.ncTypeObject.alwRvrsFromCls !== 'T')) && row.ncStatus === 'CLS') {
            return false;
        }
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WD' &&
            !(this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && (row.ncStatus === 'SPR' || row.ncStatus === 'WPD') &&
            !(this.checkCurrentPage('discrepancy') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsCls === 'T' && row.ncStatus === 'CLS' &&
            !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
            this.domain.getNcData() && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription(): boolean {
        return !this.domain.isNCOnHold() && this.domain.headerInfo.ncSubscriptionNcsn && (this.domain.getPwAdmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwAdmin().allowSubscribeAllLogin === 'T');
    }

    allowModifyKeyData(): boolean {
        return !this.domain.isNCOnHold() && this.domain.headerInfo.keyDataNcsn && this.domain.getPwAdmin().allowEditKeyData === 'T' && this.domain.ncData && this.domain.ncData.seralized && !this.domain.lockedByOther;
    }

    allowPrintLabel(): boolean {
        return (
            !this.domain.isNCOnHold() &&
            this.domain.headerInfo.keyDataNcsn &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncTypeObject &&
            (this.domain.getNcData().ncTypeObject.printLabels === 'T')
        );
    }

    allowPrintReport(): boolean {
        return (
            this.domain.getPwAdmin() &&
            (this.domain.getPwAdmin().alwProcessRptPrint == 'T')
        );
    }
    
    checkCurrentPage(pageName: string): boolean {
        return this.stateInfoService.getCurrentState().indexOf(pageName) != -1;
    }

    canDelete(): boolean {
        return false;
    }

    canCreate(): boolean {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowNcCreation to "true"
        let allowNcCreation = false;
        if (this.domain.isShopFloorNc) {
            allowNcCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowNcCreation = true;
        }
        return (this.domain.userHasEditAccess && this.domain.getPwAdmin().allowDocumentCreation == 'T' && !this.isEditingRecord()
                    && this.domain.externalCreateFlag && allowNcCreation);
    }

    saveOrCancelData(): boolean {
        return this.isEditingRecord();
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.domain.dispositionManagerDispositionChanged = false;
                this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex]);
                if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncsn) {
                    this.unlockNc(this.domain.ncData.ncsn);
                }
                this.clearSelectedLetterAndLine();
                // this.ncscope.$broadcast('NC_RECORD_CHANGED');
            } else {
                this.navigateToPage('nclist');
            }
        });
        this.domain.dispatchEvent("CANCEL_DATA_ACTION_HISTORY");
    }

    prevRecord(): void {
        this.navigateNcRecord(-1);
    }

    nextRecord(): void {
        this.navigateNcRecord(1);
    }

    firstRecord(): void {
        this.navigateNcRecord(0);
    }

    lastRecord(): void {
        this.navigateNcRecord(this.domain.currentGridResults.length);
    }

    navigateNcRecord(indexMove: number): void {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectNcGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectNcGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectNcGridRow(this.domain.currentNcRecordIndex + indexMove);
            }
        }
    }

    selectNcGridRow(index: number): void {
        if (index > -1) {
            this.unlockNc(this.domain.ncData.ncsn);
            this.domain.currentNcRecordIndex = index;
            this.clearSelectedLetterAndLine();
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex]);
        }
    }

    saveData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent("NC_RECORD_SAVE");
        });
    }

    process(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent("NC_RECORD_PROCESS");
        });
    }

    // TODO: Migration
    // childNcCreationDone() {
    //     this.dataService.childNcCreating = false;
    //     this.$state.go(this.dataService.priviousState);
    // }

    setRecord(record): void {
        if (record) {
            this.domain.setSelectedListRow(record);
            this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();

            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           record.ncsn,
                "ncnumber":       record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   record.isNcViewOnly
            };

        this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.domain.ncTypeObject = data.ncTypeObject;
                        this.setHeaderInfo(data.ncRecord);
                        this.clearSelectedLetterAndLine();
                        this.domain.dispatchEvent("NC_RECORD_CHANGED");
                        this.splitByChoices();
                        this.letterLists = null;
                    }
                });
        }
    }

    createNc(): void {
        if (this.domain.isShopFloorNc) {
            this.checkClockOn();
        } else {
            this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
            let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
            let modLinkFrom = "NC"; //while we are not linking from NC, we need to set this query parameter to correctly filter the NC Type list

            this.nonconformanceService.getNcTypeList(modLinkFrom, typeSrClass)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.ncTypeList) {
                            this.ncTypeListGridData = data.ncTypeList;
                            this.ncTypeListGridData = data.ncTypeList;
                            this.domain.isNcCreating = true;
                            this.domain.isNcCreateInit = true;
                            showModal('#NcTypeSelect');
                        } else {
                            this.tipSharedService.messageDialogBoxService.show("ERROR_ENCOUNTERED", this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
        }
    }
    
    getNcTypeListGridConfigs(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeListGridContainer);
        gridConfig.columns = this.getNcTypeListGridColumns();
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                if (this.ncTypeListGridData && this.ncTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.ncTypeSelectOkClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.ncTypeSelectOkClick();
            }
        };
        gridConfig.stateStoring = this.ncTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
    

    getNcTypeListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   this.vari[0].NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   this.vari[0].NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   this.vari[0].TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    ncTypeSelectOkClick(): void {
        $log.info('Submit NC type');
        let dataGrid = this.ncTypeGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let pass = true;

        if (selectedRows.length > 0) {
            if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
                this.unlockNc(this.domain.getNcData().ncsn);
            }
            if (this.domain.getPwAdmin().allowViewWdPriorToWcl == 'F') {
                $('#ncDisposition').hide();
            }
            let ncType = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clear();
            hideModal('#NcTypeSelect');
            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc) {
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.domain.isNcCreating = false;
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_REQUIRES_SERIAL_NUMBERS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.domain.isNcCreateInit = true;
                this.domain.setNcType(ncType);
                this.domain.ncTypeObject = ncType;
                this.clearSelectedLetterAndLine();
                this.navigateToIdentification(null, true);
            }
        }
    }

    ncTypeSelectCancelClick(): void {
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
    }

    typeSelectOkDisabled(): boolean {
        let retval = false;
        if (!this.ncTypeListGridData || this.ncTypeListGridData.length < 1) {
            retval = true;
        } else {
            let dataGrid = this.ncTypeGrid.getGridInstance();;
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length < 1) {
                retval = true;
            }
        }
        return retval;
    }

    targetNcStatusForPage(): string {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('discrepancy')) {
            if (this.domain.ncType.activatePre == 'T') {
                return 'WPD';
            } else {
                return 'NEW';
            }
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('disposition')) {
            return 'WD';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseNc(confirmWorkflowUpdate: boolean): void {
        if (this.isEditingRecord()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.documentReversalNcStatus = this.targetNcStatusForPage();

        this.isWorkflowManaged = (this.domain.ncData.serialMaster != null && this.domain.ncData.serialMaster.length > 0) &&
                    (!isNullOrEmpty(this.domain.ncData.holdOperationCode) || !isNullOrEmpty(this.domain.ncData.reworkOperationCode));

        if (this.domain.isShopFloorNc && !confirmWorkflowUpdate && this.isWorkflowManaged && this.documentReversalNcStatus == 'NEW') {
            let message = this.getVariMessage("NC_WORKFLOW_WILL_BE_CLEARED");
            message = message.replace('%1%', this.domain.ncData.ncnumber);
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseNc(true);
                }
            });
        } else {
            if (this.documentReversalNcStatus) {
                this.documentReversalCommentModel = "";
                this.documentReversalAskComments = this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T';
                showModal('#documentReversalMess');
            }
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk(): void {
        let comments = this.documentReversalCommentModel;
        if (this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getNcData().ncTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                this.tipSharedService.messageDialogBoxService.show("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            } else {
                hideModal('#documentReversalMess');
            }
        } else {
            hideModal('#documentReversalMess');
        }
        this.doReverseNc(comments);
    }
    
    doReverseNc(comments: string, forceReassignLogin?: string): void {
        let documentReversalNcStatus = this.targetNcStatusForPage();
        if (documentReversalNcStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params: NcReverseRequestDTO = {
                "ncsn":         selectedListRow.ncsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newNcStatus":  documentReversalNcStatus,
                "comments":     comments
            };
            if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                params = {
                    ...params,
                    "clearNcWorkflow": true,
                    "operationCode":   this.domain.sfeOperation.woOperationStepRecord.operationCode,
                    "stepOrder":       this.domain.sfeOperation.woOperationStepRecord.stepOrder,
                    "stepOrderSub":    this.domain.sfeOperation.woOperationStepRecord.stepOrderSub
                };
            }
            params.forceReassignTo = forceReassignLogin;
            this.nonconformanceService.reverseNc(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.loginIdList != null && data.loginIdList.length > 1) {
                    this.reassignComments = comments;
                    this.forceReassignGridData = data.loginIdList;
                    this.forceReassignGridConfig = this.getForceReassignGridConfig();
                    showModal('#forceReassignModal');
                } else {
                    let params1: NonconformanceGetRequestDTO = {
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           this.domain.headerInfo.ncsn,
                        "securityGroups": this.userData.securityGroups,
                    };
                    this.nonconformanceService.getNcRecord(params1).subscribe(record => {
                        if (record.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(record.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.clearSelectedLetterAndLine();
                            this.domain.setNcData(record);
                            let ncData = this.domain.getNcData();
                            this.setHeaderInfo( this.domain.getNcData().ncRecord);
                            this.updateWithNcRecord(ncData.ncRecord);
                            this.domain.isNcUpdating = false;
                            this.navigateToPage(this.stateInfoService.getCurrentState(), null, true);
                            this.domain.setProcessEnabled(true);
                            if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                                this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                            }
                        }
                    });
                    selectedListRow.ncStatus = documentReversalNcStatus;
                    this.domain.headerInfo.ncStatus = documentReversalNcStatus;
                }
            });
        }
    }

    loadWoOperationsListIfWorkFlowUpdatedFromSFE(): void {
        this.ncWorkflowUpdated = false;
        this.tipSharedService.rootScope.$emit("UPDATE_STEP_NC_STATUS");
    }

    getForceReassignGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.forceReassignContainer);
        gridConfig.columns = this.nonconformanceService.getForceReassignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes([0]);
            } else {
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    forceReassignClickCancel(): void {
        hideModal('#forceReassignModal');
    }

    forceReassignClickOk(): void {
        let dataGrid = this.forceReassignGrid.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if (selectedRow && selectedRow != null && selectedRow.loginid && selectedRow.loginid != null) {
            hideModal('#forceReassignModal');
            this.doReverseNc(this.reassignComments, selectedRow.loginid);
        }
    }

    checkClockOn(): void {
        this.doExtendChecks = true;
        this.tipSfeClockComponent.runClockOn(this.userData.loginId, this.domain.externalDomain, this, false).then(result => {
            $log.info("checkClockOn: ", result.clockedOn);
            if (result.clockedOn) {
                this.getClockState();
            }
            this.ncTypeSelectCreate();
        });
    }

    getClockState(): void {
        this.tipSharedService.angularDataService.getSfeClockState().subscribe(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.sfeClockState = data.clock;
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.isNcUpdating = true;
                }
            });
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }

    prepareNcRecord(ncRecord: Nonconform): Nonconform {
        let row = ncRecord;
        row.ncDateClosed = ncRecord.ncDateCls ? frmtDateToDate(ncRecord.ncDateCls) : null;
        row.ncDateCreated = ncRecord.ncDateCreat ? frmtDateToDate(ncRecord.ncDateCreat) : null;
        row.ncNumber = ncRecord.ncnumber;
        row.ncPartNumber = ncRecord.ncPn;
        row.isNcViewOnly = false;
        return row;
    }

    updateWithNcRecord(ncRecord: Nonconform): void {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord);
            let row = this.prepareNcRecord(ncRecord);
            let ncList = this.domain.getNcList();

            let selectedListRowItem = ncList.find(item => item.ncsn == ncRecord.ncsn
                && item.businessUnit == ncRecord.businessUnit);
            if (selectedListRowItem) {
                lodash.merge(selectedListRowItem, row);
                this.domain.setSelectedListRow(selectedListRowItem);
            }
        }
    }

    addNewNcRecord(ncRecord: Nonconform): void {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord);
            let row = this.prepareNcRecord(ncRecord);
            let ncList = this.domain.getNcList();
            ncList.push(row);
            this.domain.setNcList(ncList);
            if (this.domain.currentGridResults !== this.domain.ncResults) {
                this.domain.currentGridResults.push(row);
            }
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.setSelectedListRow(row);
        }
    }

    isMoveWcaToCls(): boolean {
        let ncType = this.domain.ncTypeObject;
        return ncType && ncType.moveCcaToCls == "T";
    }

    isProcessEnabled(): boolean {
        if (this.domain.isNcUpdating || this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled(): boolean {
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getReassignEnabled();
    }

    isPurchasingDetailEnabled(): boolean {
        return this.domain.selectedListRow && this.domain.selectedListRow.ncStatus && this.domain.getPwAdmin() && this.domain.getPwAdmin().allowViewPurchDetailsBtn == 'T';
    }

    reassignNcPrompt(): void {
        this.ncRecord = this.domain.getNcData().ncRecord;
        this.ncType = this.domain.getNcType();
        if (!isNullOrEmpty(this.ncRecord.ncsn)) {
            if (this.userData.restrictSupplier && (!this.defaultContacts || this.defaultContacts.length == 0)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NO_CONTACT_FOR_REASSIGN"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lockNc(this.domain.ncData.ncsn).then(data => {
                    if (this.domain.lockedNcsn == this.ncRecord.ncsn) {

                        this.reassignFindFormSettings = {
                            fromModule: "NC",
                            parentType: this.ncType,
                            showCCLoginFld: this.domain.getPwAdmin().allowReassignEmailCc == 'T'
                        }
    
                        this.reassignFindForm.loadComponent()
                            .then(element => {
                                element.openReassignModal(false);
                            })
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_NC_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    reassignNc(event: ReassignFindFormReassignEvent): void {
        if (!isNullOrEmpty(this.ncRecord.ncsn)) {
            let params: ReassignNcRequestDTO = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    this.ncRecord.ncSupplier,
                "ncsn":              this.ncRecord.ncsn,
                "reassignComntText": event.reassignComntText ? event.reassignComntText : null,
                "newNcWhoResp":      event.newWhoResp,
                "isSupplier":        this.userData.restrictSupplier ? true : false,
                "ccLoginId":         event.ccLoginId ? event.ccLoginId : ""
            };
            this.nonconformanceService.reassignNc(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ncData.ncRecord = data.ncRecord;
                    this.setHeaderInfo(data.ncRecord);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.dispatchEvent('NC_RECORD_CHANGED');
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_NC_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        this.unlockNc(this.domain.ncData.ncsn, false, false);
    }

    cancelReassignModal(): void {
        this.unlockNc(this.domain.ncData.ncsn, false, false);
    }

    isSplitEnabled(): boolean {
        let result = false;
        let pwa = this.domain.getPwAdmin();

        if (pwa && (pwa.allowSplitNcFromCreate == 'T' || pwa.allowSplitNcFromDisp == 'T') &&
                this.domain.selectedListRow && this.domain.selectedListRow.ncStatus) {
            switch (this.domain.selectedListRow.ncStatus) {
                case 'WD':
                case 'WA':
                case 'WCA':
                    result = (pwa.allowSplitNcFromDisp == 'T' ? true : false);
                    break;
                case 'NEW':
                case 'SPR':
                case 'WPD':
                    result = (pwa.allowSplitNcFromCreate == 'T' ? true : false);
                    break;
                default:
                    result = false;
                    break;
            }
            if (result) {
                let nc = this.domain.getNcData();
                if (this.domain.lockedByOther) {
                    result = false;
                } else if (nc && nc.ncsn == this.domain.selectedListRow.ncsn) {
                    //multiple work orders?
                    if (nc.workOrderList && nc.workOrderList.length > 1) {
                        result = false;
                    }
                    //multiple receivers?
                    if (result && nc.receiverList && nc.receiverList.length > 1) {
                        result = false;
                    }
                    if (result) {
                        this.splitByChoices();
                        if ( !this.canSplitBySerial && !this.canSplitByLot && !this.canSplitByLetter) {
                            result = false;
                        }
                    }
                    //Mod linked NC
                    if (result && !this.canSplitByLetter && nc.modLinkSn) {
                        result = false;
                    }
                } else {
                    result = false;
                }
            }
        }
        return result;
    }

    splitByChoices(): void {
        // what should be enabled?
        this.canSplitBySerial = false;
        this.canSplitByLot = false;
        this.canSplitByLetter = false;
        let nc = this.domain.getNcData();
        if (nc && nc.nclines && (nc.nclines.length > 1 || (nc.nclinesD && nc.nclinesD.length > 1))
            && (!nc.serialMaster || nc.serialMaster.length <= 1) && (!nc.nclinesCls || nc.nclinesCls.length == 0)) {
            this.canSplitByLetter = true;
        }
        if (nc && nc.serialMaster && nc.serialMaster.length > 1) {
            if (nc.serialMaster[0].serialNumber) {
                this.canSplitBySerial = true;
            } else {
                this.canSplitByLot = true;
            }
        }
    }

    splitNcPrompt(): void {
        this.lockNc(this.domain.ncData.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                // starting values
                this.splitBySerial = false;
                this.splitByLot = false;
                this.splitByLetter = false;
                showModal("#splitTypeChoice");
            }
        });
    }

    ncSplitTypeCancel(): void {
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    splitChange(type: string): void {
        switch (type) {
            case "serial":
                if (this.splitBySerial) {
                    this.splitByLot = false;
                    this.splitByLetter = false;
                }
                break;
            case "lot":
                if (this.splitByLot) {
                    this.splitBySerial = false;
                    this.splitByLetter = false;
                }
                break;
            case "letter":
                if (this.splitByLetter) {
                    this.splitBySerial = false;
                    this.splitByLot = false;
                }
                break;
            default:
                break;
        }
    }

    ncSplitTypeClickOK(): void {
        hideModal("#splitTypeChoice");
        if (this.splitBySerial) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_SERIAL_TO_SPLIT;
            this.splitGridData = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLot) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_TRACEABLE_TO_SPLIT;
            this.splitGridData = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLetter) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_LETTERS_TO_SPLIT;
            this.splitLetterData = this.prepareSplitLetterList();
            if (!this.splitLetterConfig) {
                this.splitLetterConfig = this.getTraceableSplitGridConfig(true);
            } else {
                let datagrid = this.splitLetterGrid.getGridInstance();
                datagrid.clearSelection();
            }
            this.letterValues = [];
            for (let i = 0; i < this.splitLetterData.length; i++) {
                let line = this.splitLetterData[i];
                this.letterValues.push(line.ncLetter);
            }
            this.disabledValues = this.letterValues.slice(0, this.letterValues.length - 1);
            showModal("#splitLetterChoose");
        }
    }

    getTraceableSplitGridConfig(splitLetter: boolean): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(splitLetter ? this.splitLetterContainer : this.splitGridContainer);
        gridConfig.columns = splitLetter ? this.letterSplitColumns() : this.traceableSplitColumns();
        gridConfig.allowColumnReordering = false;
        gridConfig.export = {
            "enabled":                 false
        },
        gridConfig.grouping = null,
        gridConfig.groupPanel =  {
            "visible": false
        },
        gridConfig.filterRow = {
            "visible": false
        },
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.height = 350;
        if (splitLetter) {
            gridConfig.onCellPrepared = (e) => {
                $log.info('onCellPrepared', e);
                // TODO Migration
                // if (e.rowType === "data" && e.column.command === 'select' && self.disabledValues.indexOf(e.data.ncLetter) > -1) {
                //     var instance = e.cellElement.find('.dx-select-checkbox').dxCheckBox("instance");
                //     instance.option("disabled", true);
                //     e.cellElement.off();
                // }
            };
            gridConfig.onSelectionChanged = (e) => {
                $log.info('onSelectionChanged', e);
                this.splitSelectCount = e.selectedRowsData.length;
                if (e.currentSelectedRowKeys && e.currentSelectedRowKeys.length > 0) {
                    this.updateDisabled(e.currentSelectedRowKeys[0].ncLetter, true);
                } else if (!this.deselecting) {
                    this.updateDisabled(e.currentDeselectedRowKeys[0].ncLetter, false);
                } else {
                    this.deselecting = false;
                }
                let disabledKeys = e.selectedRowKeys.filter(i => this.disabledValues.indexOf(i.ncLetter) > -1);
                if (disabledKeys.length > 0) {
                    this.deselecting = true;
                    e.component.deselectRows(disabledKeys);
                }
                e.component.repaint();
            };
        } else {
            gridConfig.onSelectionChanged = (e) => {
                this.splitSelectCount = e.selectedRowsData.length;
                $log.info('onSelectionChanged', e, this.splitSelectCount);
            };
        }
        return gridConfig;
    }

    traceableSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   this.vari[0].QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   this.vari[0].SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   this.vari[0].LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   this.vari[0].DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   this.vari[0].HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   this.vari[0].TRACE_CODE
            }
        ];
        return columns;
    }

    letterSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   this.vari[0].QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.vari[0].LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption":   this.vari[0].DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   this.vari[0].CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.vari[0].DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.vari[0].DEFECT_LOCATION
            }
        ];
        return columns;
    }

    prepareSplitLetterList(): any {
        let response = [];
        if (this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
            response = this.domain.getNcData().nclinesD.map(line => {
                let ncline = this.domain.getNcData().nclines.find(letter => letter.ncLetter == line.ncLetter);
                return {
                    "lineQty":        line.lineQty,
                    "ncLetter":       line.letterAndLine,
                    "disposition":    line.disposition,
                    "causeCode":      line.causeCode,
                    "defectCode":     ncline.defectCode,
                    "defectLocation": ncline.defectLocation,
                    "onlyLetter":     ncline.ncLetter
                };
            });
        } else {
            response = this.domain.getNcData().nclines.map(letter => {
                return {
                    "lineQty":        letter.lineQty,
                    "ncLetter":       letter.ncLetter + "1",
                    "disposition":    "",
                    "causeCode":      letter.causeCode,
                    "defectCode":     letter.defectCode,
                    "defectLocation": letter.defectLocation,
                    "onlyLetter":     letter.ncLetter
                };
            });
        }
        return response;
    }

    updateDisabled(letter: string, selecting: boolean): void {
        let idx = this.letterValues.indexOf(letter);
        if (idx > 1) {
            if (selecting) {
                idx--;
            }
            if (idx < 1) {
                idx = 1;
            }
            if (idx > this.letterValues.length - 1) {
                idx = this.letterValues.length - 1;
            }
            this.disabledValues = this.letterValues.slice(0, idx);
        }
    }

    ncTraceSplitClickOK() {
        let grid = this.splitGrid.getGridInstance();
        let selected = grid.getSelectedRowsData();
        // validate
        if (this.splitGridData.length == this.splitSelectCount) {
            let message = this.vari[0].AT_LEAST_ONE_UNSELECTED;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        let message = this.emptyLetterCheck(selected);
        if (message) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        // validations passed, moving on
        hideModal("#splitTraceChoose")
        //
        this.splitToSingle = 'F';
        if (selected.length > 1) {
            let message;
            if (this.splitBySerial) {
                message = this.vari[0].SERIAL_TO_SINGLE_QUESTION;
            } else {
                message = this.vari[0].TRACEABLE_TO_SINGLE_QUESTION;
            }
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.splitToSingle = 'T';
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.splitToSingle = 'F';
                } else {
                    // they cancelled, so do nothing.
                    this.unlockNc(this.ncRecord.ncsn, false);
                    return;
                }
                if (this.splitBySerial) {
                    this.ncSplitBySerial(selected);
                } else {
                    this.ncSplitByLot(selected);
                }
            });
        } else {
            if (this.splitBySerial) {
                this.ncSplitBySerial(selected);
            } else {
                this.ncSplitByLot(selected);
            }
        }
    }

    ncSplitBySerial(selected) {
        $log.info("ncSplitBySerial ", this.splitToSingle);
        $log.info("selected: ", selected);
        this.ncTraceableSplit(selected);
    }

    ncSplitByLot(selected) {
        $log.info("ncSplitByLot ", this.splitToSingle);
        $log.info("selected: ", selected);
        this.ncTraceableSplit(selected);
    }

    ncTraceableSplit(selected: TraceableElementDTO[]): void {
        let params: NonconformSplitTraceRequestDTO = {};
        params.ncsn = this.domain.selectedListRow.ncsn;
        params.businessUnit = this.userData.businessUnit;
        params.splitToSingle = this.splitToSingle;
        params.splitList = selected;
        if (this.domain.selectedListRow.ncStatus === 'WD') {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        this.nonconformanceService.splitNcTraceable(params).subscribe(data => {
            $log.info("splitNcTraceable result: ", data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.setNcData(data.nonconformanceDTO);
                this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                this.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                this.splitByChoices();
                this.letterLists = null;
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }

    ncLetterSplitClickOK() {
        let grid = this.splitLetterGrid.getGridInstance();
        let selected = grid.getSelectedRowsData();
        $log.info("ncLetterSplitClickOK: ", selected);

        this.validateSplitByLetter(selected).then(newNcQty => {
            hideModal("#splitLetterChoose");
            // show NEW message
            let warningMessage = this.getVariMessage("SPLIT_NC_REVERSED_TO_NEW");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                let params: NonconformSplitLetterRequestDTO = {};
                params.ncsn = this.domain.selectedListRow.ncsn;
                params.businessUnit = this.userData.businessUnit;
                if (this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
                    params.splitFromDisposition = true;
                } else {
                    params.splitFromDisposition = false;
                }
                params.splitList = selected;
                params.newNcQuantity = newNcQty;
                this.nonconformanceService.splitNcLetter(params).subscribe(data => {
                    $log.info("splitNcLetter result: ", data);
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setNcData(data.nonconformanceDTO);
                        this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                        this.clearSelectedLetterAndLine();
                        this.domain.dispatchEvent('NC_RECORD_CHANGED');
                        this.navigateToIdentification(null, true);
                        this.splitByChoices();
                        this.letterLists = null;
                    }
                    this.unlockNc(this.domain.ncData.ncsn, false);
                });
            });
        });
    }

    getLetterLists() {
        this.letterLists = {};
        let nc = this.domain.getNcData();
        if ( nc && nc.serialCreate && nc.serialCreate.length) {
            for (let i = 0; i < nc.serialCreate.length; i++) {
                let item = nc.serialCreate[i];
                if (this.letterLists[item.ncLetter]) {
                    this.letterLists[item.ncLetter].push(item.ncTransactSn);
                } else {
                    this.letterLists[item.ncLetter] = [ item.ncTransactSn ];
                }
            }
        }
    }

    emptyLetterCheck(selected) {
        let message = null;
        //
        this.getLetterLists();
        let tsn = null;
        let letter = null;
        let reduceLists = lodash.cloneDeep(this.letterLists);
        let keys = Object.keys(reduceLists).sort();
        for (let i = 0; i < selected.length; i++) {
            let item = selected[i].transactSn;
            for (let j = 0; j < keys.length; j++) {
                let key = keys[j];
                let arr = reduceLists[key];
                let ai = arr.findIndex( (val) => {
                    return val == item;
                });
                if (ai > -1) {
                    arr.splice(ai, 1);
                }
            }
        }
        for (let i = 0; i < keys.length - 1; i++) {
            let key = keys[i];
            if (reduceLists[key].length < 1) {
                tsn = this.letterLists[key][this.letterLists[key].length - 1];
                letter = key;
                break;
            }
        }
        if ( tsn ) {
            let nc = this.domain.getNcData();
            let sm = nc.serialMaster.find( (item) => {
                return item.transactSn == tsn;
            });
            message = this.vari[0].SERIAL_SELECTED_CANNOT_BE_SPLIT;
            let tname;
            if (sm.serialNumber) {
                tname = sm.serialNumber;
            } else {
                let arr = [];
                arr.push(sm.lotCode ? sm.lotCode : "");
                arr.push(sm.dateCode ? sm.dateCode : "");
                arr.push(sm.heatCode ? sm.heatCode : "");
                arr.push(sm.traceCode ? sm.traceCode : "");
                tname = arr.join(":");
            }
            message = message.replace("%1%", tname);
            message = message.replace("%2%", letter);
        }
        return message;
    }

    validateSplitByLetter(selectedLetters: any): Promise<number> {
        let splitQty = selectedLetters.map(o=>o.lineQty).reduce((a, b)=>a + b);
        let origNcQty = this.domain.ncData.ncRecord.ncQtyNc;
        let newNcQty = origNcQty - splitQty;
        let failed = newNcQty < 1;

        if (!failed) {
            for (let i in this.domain.getNcData().nclines) {
                let letter = this.domain.getNcData().nclines[i];
                let index = selectedLetters.findIndex(l => l.onlyLetter == letter.ncLetter);
                if ( (index == -1 && letter.lineQty > newNcQty && letter.lineQty != origNcQty)
                    || (index > -1 && letter.lineQty - splitQty > newNcQty)) {
                    failed = true;
                    break;
                }
            }
        }

        if (!failed && this.domain.getNcData().nclinesD && this.domain.getNcData().nclinesD.length > 0) {
            for (let i in this.domain.getNcData().nclinesD) {
                let line = this.domain.getNcData().nclinesD[i];
                let index = selectedLetters.findIndex(l => l.ncLetter == line.letterAndLine);
                if (index == -1 && line.lineQty > newNcQty && line.lineQty != origNcQty) {
                    failed = true;
                    break;
                }
            }
        }

        if (failed) {
            let message = this.getVariMessage("CANNOT_SPLIT_NC_LETTER_WILL_LEAVE_PARTIAL_QTY");
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.reject();
        } else {
            return Promise.resolve(newNcQty);
        }
    }
    
    // TODO: Migration
    // fullScreenModal() {
    //     if (angular.element('#pageContent').hasClass("no-margin")) {
    //         angular.element("#stickySidebar").show();
    //         angular.element("#shopFloorUiTop").show();
    //         angular.element('#pageContent').removeClass("no-margin");
    //         if (this.$state.current.name.includes("app.shopfloorexecution.sfenonconformance")) {
    //             showFirstPane("ShopFloorSplitter");
    //         }
    //     } else {
    //         angular.element("#stickySidebar").hide();
    //         angular.element("#shopFloorUiTop").hide();
    //         angular.element('#pageContent').addClass("no-margin");
    //         if (this.$state.current.name.includes("app.shopfloorexecution.sfenonconformance")) {
    //             hideFirstPane("ShopFloorSplitter");
    //         }
    //     }
    // }

    ncTypeSelectCreate(): void {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = "NC"; //while we are not linking from NC, we need to set this query parameter to correctly filter the NC Type list

        this.nonconformanceService.getNcTypeList(modLinkFrom, typeSrClass)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    if (this.domain.isShopFloorNc) {
                        this.ncTypeListGridData = this.ncTypeListGridData.filter(function(obj) {
                            if (obj.appliesToShopFloor == 'T') {
                                return obj;
                            }
                        });
                    }
                    this.domain.isNcCreating = true;
                    showModal('#NcTypeSelect');
                }
            });
    }

    canClickDone(): boolean {
        return Boolean(this.domain.stateToReturn);
    }

    processNcToNxtState(): void {
        let request = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           this.domain.getNcData().ncRecord.modLinkSn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.setHeaderInfo(this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = { 'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = null;
                    if (!this.domain.isShopFloorNc) {
                        stateToGo = 'app.nonconformance.ncdisposition';
                    } else {
                        stateToGo = 'app.shopfloorexecution.sfenonconformance.sfencdisposition';
                    }
                    this.uiRouter.stateService.go(stateToGo, params, { "reload": stateToGo });
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    onDoneClick(): void {
        let ncRec = this.domain.getNcData();
        if (this.domain.previousState) {
            let params = {
                "ncsn": null,
                "risn": null,
                "ncNumber": null,
                "ncStatus": null
            };
            if (ncRec) {
                params.ncsn = ncRec.ncsn;
                params.ncNumber = ncRec.ncnumber;
                params.ncStatus = ncRec.ncStatus;
                if (ncRec.modLinkFrom == "RI" && ncRec.modLinkSn) {
                    params.risn = ncRec.modLinkSn;
                }
            }
            let stateToGo = this.domain.previousState;
            this.uiRouter.stateService.go(stateToGo, params);
            this.domain.previousState = null;
        } else if (this.domain.stateToReturn && this.domain.getNcData().ncRecord.modLinkFrom && this.domain.getNcData().ncRecord.modLinkFrom != "NC") {
            let params = { "ncsn": ncRec.ncsn,  "ncNumber": ncRec.ncnumber, "ncStatus": ncRec.ncStatus };
            let stateToGo = this.domain.stateToReturn;
            this.uiRouter.stateService.go(stateToGo, params);
            this.domain.stateToReturn = null;
            this.domain.previousState = null;
            this.domain.siState = null;
        } else {
            if (this.domain.getNcData().ncRecord.modLinkFrom == "NC") {
                if (this.isEditingRecord()) {
                    let message = this.vari[0]["UNSAVED_QUERIES"];
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.childNcNotSaved = true;
                            this.processNcToNxtState();
                        }
                    });
                } else {
                    this.processNcToNxtState();
                }
            } else if (this.domain.getNcData().ncRecord.modLinkFrom == "CH") {
                let params = { 'chsn': this.domain.getNcData().ncRecord.modLinkSn };
                let stateToGo = 'app.complainthandling.chidentification';
                this.uiRouter.stateService.go(stateToGo, params);
            } else if (this.domain.parentncsn != null) {
                this.navigateToParentNc(this.domain.parentncsn);
            }
        }
    }

    navigateToParentNc(ncsn: number): void {
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.setHeaderInfo( this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = {'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = this.domain.stateToReturn;
                    this.uiRouter.stateService.go(stateToGo, params, { "reload": stateToGo });
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    showModifyKeyData(): void {
        if (this.keyDataNcsn) {
            this.lockNc(this.domain.ncData.ncsn).then( data => {
                if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                    if (!this.keyDataGridConfig) {
                        this.keyDataGridConfig = this.getKeyDataGridConfig();
                    }
                    this.keyDataGridData = [];
                    this.keyDataModified = false;
                    this.keyDataModifiedRow = null;
                    this.keyDataSavedRow = null;
                    let params = {
                        "ncsn":         this.keyDataNcsn,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.nonconformanceService.getNcKeyData(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.unlockNc(this.domain.ncData.ncsn, false);
                        } else {
                            for (let i = 0; i < data.keyData.length; i++) {
                                data.keyData[i].index = i;
                            }
                            this.keyDataOriginalData = lodash.cloneDeep(data.keyData);
                            this.keyDataCurrentData = lodash.cloneDeep(data.keyData);
                            this.keyDataGridData = data.keyData;
                            showModal('#modifyKeyDataModal')
                        }
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataClickOk(): void {
        this.saveKeyData();
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                this.tipSharedService.messageDialogBoxService.show("FROM_HOST_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.saveKeyDataToDb();
                        });
                    }
                });
                return; // exit after 1st row.fromHost
            }
        }
        // no row.fromHost
        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
            this.saveKeyDataToDb();
        });
    }

    modifyKeyDataClickCancel(): void {
        hideModal('#modifyKeyDataModal');
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    getFilteredKeyDataGridData() {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.keyDataGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getKeyDataGridConfig(): TipGridConfig<NcKeyDataDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceService.getKeyDataGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.keyDataModified && !this.keyDataSavedRow) {
                this.keyDataSavedRow = e.oldData;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.keyDataModified = true;
                this.keyDataModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified && e.row.data.index != this.keyDataModifiedRow.index) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                    e.editorOptions.addClass( "uppercase" );
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    allowKeyDataFirst(): boolean {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    allowKeyDataPrev(): boolean {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataNext(): boolean {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataLast(): boolean {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    canSaveKeyData(): boolean {
        return this.keyDataModified;
    }

    canCancelKeyData(): boolean {
        return this.keyDataModified;
    }

    firstKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData(): void {
        if (this.canSaveKeyData()) {
            for (let i = 0; i < this.keyDataCurrentData.length; i++) {
                if (this.keyDataCurrentData[i].index === this.keyDataModifiedRow.index) {
                    this.keyDataCurrentData[i] = lodash.cloneDeep(this.keyDataModifiedRow);
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
    }

    cancelKeyDataChanges(): void {
        if (this.canCancelKeyData()) {
            if (this.keyDataSavedRow) {
                for (let i = 0; i < this.keyDataGridData.length; i++) {
                    if (this.keyDataGridData[i].index === this.keyDataSavedRow.index) {
                        this.keyDataGridData[i] = this.keyDataSavedRow;
                    }
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
    }

    saveKeyDataToDb(): void {
        let params = {
            "updates":      [],
            "businessUnit": this.userData.businessUnit
        };
        for (let row1 of this.keyDataOriginalData) {
            for (let row2 of this.keyDataCurrentData) {
                if (row1.index === row2.index) {
                    let different = false;
                    for (let name of Object.getOwnPropertyNames(row1)) {
                        if (row1[name] !== row2[name]) {
                            different = true;
                            break;
                        }
                    }
                    if (different) {
                        let saveRow = {
                            "ncsn":         row2.ncsn,
                            "oldSerialNum": row1.serialNum,
                            "newSerialNum": row2.serialNum,
                            "dateCode":     row2.dateCode,
                            "heatCode":     row2.heatCode,
                            "lotCode":      row2.lotCode,
                            "traceCode":    row2.traceCode
                        };
                        params.updates.push(saveRow);
                    }
                    break;
                }
            }
        }
        console.log(`STUFF: ${JSON.stringify(params)}`);
        this.nonconformanceService.updateNcKeyData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dispatchEvent('NC_MODIFY_KEY_DATA_UPDATED');
                hideModal('#modifyKeyDataModal');
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }
    
    drilldownAssignedTo(): void {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.headerInfo.ncWhoResp,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    drilldownRevisedBy(): void {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.headerInfo.whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    allowCopyToClipboard(): boolean {
        return this.domain.ncData && this.domain.ncData.ncsn && !this.domain.isNcCreating;
    }

    copyToClipboard(): void {
        let link = window.location.href;
        let split = link.split("/", 3);
        let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=app.nonconformance.ncidentification&ncsn=%ncsn%&businessUnit=%bu%";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%ncsn%", this.domain.ncData.ncsn.toString());
        clipboardLink = clipboardLink.replace("%bu%", this.domain.ncData.businessUnit);
        var textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = clipboardLink;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
    }

    showNcAuditTrails(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("NC", this.domain.headerInfo.ncsn, this.domain.headerInfo.businessUnit)
            })
    }

    canViewDiscrepancy(): boolean {
        if (this.domain.selectedListRow ) {
            let stat = this.domain.selectedListRow.ncStatus;
            switch ( stat ) {
                case "NEW":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreNew349) || this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "SPR":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreSupRvw349) || this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "WPD":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePrePredis349) || this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'N') {
                        return false;
                    }
                    break;
                default:
                    break;
            }
        }
        return true;
    }

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "NC"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent): void {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true);
                    this.NCDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.nctypesetupdomain.saveDataDisable = false;
                }
            }
        }
    }

    getAttachmentSettings(isFieldsReadOnly: boolean): TipAttachmentSettings  {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements(isFieldsReadOnly: boolean): Promise<void>  {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.ncType.ncTypePk,
            "moduleRev":    this.ncType.typeRev,
            "moduleSn":     this.ncRecord ? this.ncRecord.ncsn : 0,
            "businessUnit": this.ncRecord ? this.ncRecord.businessUnit : "",
            "moduleName":   "NC",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.nonconformanceService.getAllCustomElements(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            let newElement = this.prepareElementToDisplay(data.elements[i], isFieldsReadOnly);
                            if (newElement.carryForwardData) {
                                this.popupView = this.popupView ? this.popupView : [];
                                this.popupView.push(newElement);
                            } else {
                                this.NCDrawerView.push(newElement);
                            }
                            this.customDataDivArray.push(newElement.id);
                        }
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(ncLetter: string, ncLine: number): Promise<void> {
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId as number);
                }
            }
        }
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && elementIdList.length > 0) {
            let params: NcCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            this.domain.isCustomDataLoading = true;
            return firstValueFrom(this.nonconformanceService.getSavedCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
                this.domain.isCustomDataLoading = false;
            });
        } else {
            if (this.ncRecord && elementIdList.length > 0) {
                //if we have an NC record and an elementIdList without an ncsn, we are creating a record
                //Call clearCustomDataElementValues to populate the custom data elements with their default values.
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }
    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList: number[]): void {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key in this.lookUpUIElementById) {
                if (elementIdList[i] == this.lookUpUIElementById.get(key).elementId) {
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById.get(key).attachmentSettings) {
                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = 0;
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i] + 'ev2'] = "";
                            this.customElementData[elementIdList[i] + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: NcCustomData[], validationOnly?: boolean, moduleName?: string, isfromOtherModule?: boolean): any {
        let customElementData = validationOnly ? new Map() : this.customElementData;
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let key in this.lookUpUIElementById) {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById.get(key).elementId) {
                        switch (this.lookUpUIElementById.get(key).elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        this.customElementMemoUpdating = true;
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule(dataFromDb[i].textMtsn, moduleName).then(data => {
                                                this.lookUpUIElementById.get(key).memoTextOriginal = lodash.cloneDeep(customElementData[dataFromDb[i].elementId]);
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.customElementMemoUpdating = false;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.lookUpUIElementById.get(key).memoTextOriginal = lodash.cloneDeep(customElementData[dataFromDb[i].elementId]);
                                                this.customElementMemoUpdating = false;
                                            });
                                        }
                                        this.lookUpUIElementById.get(key).textMtsn = dataFromDb[i].textMtsn;
                                    }
                                } else {
                                    customElementData[dataFromDb[i].elementId] = "";
                                    this.lookUpUIElementById.get(key).memoTextOriginal = "";
                                }
                                if (dataFromDb[i].attachmentGrp && this.lookUpUIElementById.get(key).attachmentSettings) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "NC", this.userData.businessUnit).then(data => {
                                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                }
                                break;
                            case 'number':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    loadCustomElementsDataForValidation(ncLines: any[]): Promise<void> {
        var promiseList = [];
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }
        this.customElementDataByLetter = new Map();
        for ( let i = 0; i < ncLines.length;i++ ) {
            let promise = this.loadCustomElementDataForLine( i, elementIdList, ncLines, ncLines[i].ncLetter, ncLines[i].lineNumber );
            promiseList.push(promise);
        }

        return Promise.all(promiseList).then(() => {
            return;
        });
    }

    loadCustomElementDataForLine(lineIndex: number, elementIdList: number[], ncLines: any[], ncLetter: string, ncLine: number): Promise<void> {
        if ( lineIndex > -1 && ncLines.length > lineIndex && elementIdList.length > 0 ) {
            return this.getCustomElementsDataByLetterForValidation(elementIdList, ncLetter, ncLine);
        } else {
            return Promise.resolve();
        }
    }

    /**Get custom element data from DB */
    getCustomElementsDataByLetterForValidation(elementIdList: number[], ncLetter: string, ncLine: number): Promise<void> {
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && elementIdList.length > 0) {
            let params: NcCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getSavedCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
                        let key = ncLetter + (ncLine ? ncLine : '');
                        this.customElementDataByLetter.set(key, lodash.cloneDeep(customElementData));    //Key will be (ncLetter + ncLine) in Disposition and Closure screen
                    }
                }
            });
        }
    }

    isCustomElementValid(element: TipQaUiElement): void {
        $log.info("isElementValid --> " + element);
        let key = this.ncLineItem.ncLetter + (this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : '');
        let customElementData = this.customElementDataByLetter.get(key);
        if (element.isRequired && element.isCustomElement && customElementData && ((element.elementType == 'checkbox' && customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(customElementData[element.bindValue]))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule(mtsn: number, moduleName: string): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.nonconformanceService.getMemoText(ncParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(ncLetter: string, ncLine: number, updatingParentNc: boolean, docRevision: number): Promise<void> {
        let dataToSave = this.createCustomElemenetDataDto();
        for (let i = 0; i < dataToSave.length; ++i) {
            dataToSave[i].docRevision = docRevision;
        }
        let ncsn = updatingParentNc ? this.domain.ncRecordSaved.ncsn : this.ncRecord.ncsn;
        
        if (ncsn && this.domain.isCustomDataLoading != true) {
            let params: NcCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "ncsn":               ncsn,
                "screenName":         this.name,
                "ncLetter":           ncLetter,
                "ncLine":             ncLine
            };
            return firstValueFrom(this.nonconformanceService.saveCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto(): NcCustomElementDataDTO[] {
        let customElementDataDTO: NcCustomElementDataDTO[] = [];
        if (this.customElementData) {
            //TODO: Time duration element for NC
            for (var key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            // eslint-disable-next-line no-redeclare
            for (var key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: NcCustomElementDataDTO = {};
                    data.elementId =  parseInt(key);
                    data.carryForwardData =  ((this.lookUpUIElementById &&
                        this.lookUpUIElementById.has(key)) ? tfToBoolean(this.lookUpUIElementById.get(key).carryForwardData) : null);
                    //(elementToView.carryForwardData == "T") ? true : false;
                    data.guiElementsFk = this.lookUpUIElementById.get(key).guiElementsPk;
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById.get(key).memoTextOriginal && !this.customElementMemoUpdating 
                                    && (!this.lookUpUIElementById.get(key).textMtsn || 'memoTextOriginal' in this.lookUpUIElementById.get(key))) || this.saveCustomDataFromOtherModule) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById.get(key).attachmentSettings && this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById[element].isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.ncType.ncTypePk,
                "moduleRev":         this.ncType.typeRev,
                "moduleName":        "NC",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.nonconformanceService.updateRecordsToElementsRelation(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }
    
    saveNcType(): Promise<boolean> {
        let params = this.nctypesetupdomain.getSaveNcTypeReqDto();
        return this.dataService.saveOrUpdateNcType(params).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.ncType) {
                    this.nctypesetupdomain.saveNcTypeCallback(data.ncType, params.newNcType);
                    this.domain.setNcType(data.ncType);
                    this.domain.ncTypeObject = data.ncType;
                    this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        });
    }

    createLinkedCaCallback(caRecord: any, selectedLetters: any): Promise<void> {
        for (let j = 0; j < this.domain.ncData.nclines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (this.domain.ncData.nclines[j].ncLetter == selectedLetters[i].ncLetter) {
                    this.domain.ncData.nclines[j].canumber = caRecord.canumber;
                }
            }
        }
        let params_C: NclineListDTO = {
            "ncLineList":   this.domain.ncData.nclines,
            "ncsn":         this.domain.ncData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return firstValueFrom(this.nonconformanceService.saveNcDiscrepancy(params_C))
            .then(data2 => {
                if (data2.message) {
                    this.tipSharedService.messageDialogBoxService.show(data2.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.uiRouter.stateService.go('app.correctiveaction.caidentification', {"casn": caRecord.casn, "caReturnState": this.stateInfoService.getCurrentState()});
                }
            });
    }

    createCa(): void {
        let propertyMap = {
            "caPn":                 "ncPn",
            "caPnRev":              "ncPnRev",
            "partDescription":      "ncPnDesc",
            "caSupplier":           "ncSupplier",
            "siteCode":             "siteCode",
            "workOrder":            "workOrder",
            "caCommodity":          "ncCommodity",
            "caContract":           "ncContract",
            "caModelNumber":        "ncModelNumber",
            "caProject":            "ncProject",
            "caPo":                 "ncPo",
            "caQtyNc":              "ncQtyNc",
            "caLotQty":             "ncLotQty",
            "caQtyInsp":            "ncQtyInsp",
            "caLn":                 "ncLn",
            "releaseNum":           "releaseNum",
            "mslLevel":             "mslLevel",
            "caPartCriticality":    "ncPartCriticality",
            "caPriority":           "ncPriority",
            "modLinkSn":            "ncsn",
            "caLocation":           "ncLocation",
            "caFactoryCode":        "ncFactoryCode",
            "fracasIdentifier":     "fracasIdentifier",
            "caProgramCode":        "ncProgramcode",
            "caSummary":            "ncSummary",
            "caBuyer":              "ncBuyer",
            "caSupPn":              "ncSupPn",
            "mfgPartNumber":        "mfgPartNumber",
            "caDrawNum":            "ncDrawNum",
            "caDrawRev":            "ncDrawRev",
            "workCenter":           "workCenter",
            "planner":              "planner",
            "lotNumber":            "lotNumber",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "salesOrderNumber",
            "salesOrderLineNumber": "salesOrderLineNumber",
            "workSupervisor":       "workSupervisor"
        };
        let params = {
            "parentRecord":      this.domain.ncData.ncRecord,     //Object from where you want to copy data to CA identification
            "parentLines":       this.domain.ncData.nclines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":       propertyMap,      //Map which map properties of two module
            "currentModule":     'NC',           //Module in which you are currently in
            "letterFieldName":   'ncLetter',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect": true,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       null,     //allowLetterSelect is false than set the current line as default line
            "caDataField":       'canumber',       //casn or canumber in defaultLine/parentLines
            "moduleFk":          this.domain.ncType.ncTypePk,
            "moduleRev":         this.domain.ncType.typeRev,
            "moduleName":        "NC",
            "moduleSn":          this.domain.ncData.ncRecord.ncsn,
            "screenName":        "ncIdentification"
        };

        if (this.domain.ncData.nclines.length == 1) {
            params.allowLetterSelect = false;
            params.defaultLine = this.domain.ncData.nclines[0];
        }
        this.lockNc(this.domain.ncData.ncRecord.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncRecord.ncsn && !this.domain.lockedByOther) {
                // TODO Migration
                // this.domain.findFormLoaded.linkedCaCreation = true;
                // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                //     
                //     // openLinkedCaCreationPrompt( this, params);
                // }, 0);
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelCreationUnlock(): void {
        this.unlockNc(this.domain.lockedNcsn);
    }

    updateCustomElementValidations(): void {
        let tmpNCDrawerView = this.originalNCDrawerView;
        if (tmpNCDrawerView) {
            let ncDrawerViewDiff = tmpNCDrawerView.filter(x => !this.NCDrawerView.includes(x));
            ncDrawerViewDiff.forEach(diffRecord => {
                if (diffRecord.elementType == "dropdown" && diffRecord.isCustomElement) {
                    this.isCustomElementUpdated = true;
                }
            });
        }
        this.originalNCDrawerView = [];
        this.NCDrawerView.forEach(drawerRecord => {
            this.originalNCDrawerView.push(drawerRecord);
        });
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    if (this.lookUpUIElementById.get(key).isRequired != this.lookUpUIElementById.get(key).forceRequired) {
                        this.lookUpUIElementById.get(key).isRequired = this.lookUpUIElementById.get(key).forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                    if ( this.name == "ncIdentification") {
                        if (this.lookUpUIElementById.get(key).orignalIsLocked != this.lookUpUIElementById.get(key).isLocked) {
                            this.lookUpUIElementById.get(key).orignalIsLocked = this.lookUpUIElementById.get(key).isLocked;
                            this.isCustomElementUpdated = true;
                        }
                        if (this.lookUpUIElementById.get(key).orignalCanFlowOver != this.lookUpUIElementById.get(key).canFlowOver) {
                            this.lookUpUIElementById.get(key).orignalCanFlowOver = this.lookUpUIElementById.get(key).canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    

    saveNcData(rec: Nonconform, handleValidationErrors?: Function): void {
        this.validateNcWorkFlowHoldStatus(rec, this.domain.ncData.serialMaster).then(() => {
            this.ncRecord = rec;
            if (this.ncRecord.ncPo) {
                this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
            }
            this.ncRecord.businessUnit = this.ncRecord.businessUnit ? this.ncRecord.businessUnit : this.userData.businessUnit;
            this.ncRecord.ncType = this.ncRecord.ncType ? this.ncRecord.ncType : this.domain.getNcType().typeCode;
            this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev ? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;

            let ncRecordParams: NcCreateAndUpdateRequestDTO = {};
            ncRecordParams.nonconformance = lodash.cloneDeep(this.ncRecord);
            if (this.ncRecord && this.ncRecord.ncLotControlled == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                ncRecordParams.isLotControlled = true;
            } else {
                ncRecordParams.isLotControlled = false;
            }

            if (this.ncRecord && this.ncRecord.ncSerials == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                ncRecordParams.isSerialized = true;
            } else {
                ncRecordParams.isSerialized = false;
            }
            if (ncRecordParams.nonconformance.ncDateCreat) {
                ncRecordParams.nonconformance.ncDateCreat = dateToFrmtDateDetailed(ncRecordParams.nonconformance.ncDateCreat);
            } 
            if (ncRecordParams.nonconformance.dueDate) {
                ncRecordParams.nonconformance.dueDate = dateToFrmtDate(ncRecordParams.nonconformance.dueDate);
            } 

            ncRecordParams.loginId = this.userData.loginId;
            ncRecordParams.businessUnit = this.userData.businessUnit;
            ncRecordParams.isNcCreating = this.domain.isNcCreating;
            ncRecordParams.isNcUpdating = this.domain.isNcUpdating;
            ncRecordParams.isNcHoldOrRelUpdating = this.domain.isNcHoldOrRelUpdating;
            ncRecordParams.isNcTypeModified = this.domain.ncTypeModified;
            ncRecordParams.ncsn = this.ncRecord.ncsn ? this.ncRecord.ncsn : 0;

            //ncRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            ncRecordParams.serialMaster = this.domain.ncData.serialMaster;

            this.nonconformanceService.saveNcIdentification(ncRecordParams)
                .subscribe(data => {
                    $log.info('saveNcDataToDb Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (handleValidationErrors) {
                            handleValidationErrors(message);
                        }
                    } else {
                        this.domain.isNcUpdating = false;
                        if (this.ncWorkflowUpdated) {
                            this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                        }
                    }
                });
        });
    }

    openNcLetterModal(): void {
        this.ncDiscDesc = "";
        this.ncDispInst = "";
        this.ncLetterListGridData = [];
        this.currentSelectedNcLetter = null;
        this.ncLetterListGridContainer = this.enums.NCLETTER_LIST_CONTAINER;
        this.ncLetterListGenericName = this.enums.NCLETTER_LIST_GENERIC_NAME;
        this.ncLetterListGridConfig = this.getNcLetterListGridConfig();
        this.setNcLetterModalEditorConfig();
        if (this.domain.ncData) {
            this.ncLetterListGridData = lodash.cloneDeep(this.domain.ncData.viewLetterList);
            this.hideNcLineDFields();
        }
        this.initNcLetterAttachmentSettings();
        showModal("#selectNcLetterModal");
    }

    hideNcLineDFields(): void {
        if (this.domain.getPwAdmin().allowViewWdPriorToWcl === "F" && this.domain.ncData.ncStatus !== "WCL" && this.domain.ncData.ncStatus !== "CLS") {
            this.ncLetterListGridData = this.ncLetterListGridData.map(item => {
                item.lineNumber = null;
                item.dispCauseCode = null;
                item.dispDisposition = null;
                item.dispLineQty = null;
                item.costOfQuality = null;
                return item;
            });
        }
    }

    initNcLetterAttachmentSettings(): void {
        this.ncDispInstAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncDiscDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    getNcLetterListGridConfig(): TipGridConfig<NcLineDDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncLetterListGridContainer);
        gridConfig.columns = this.getNcLetterListGridColumns();
        gridConfig.showBorders = true;
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.ncLetterListGridData && this.ncLetterListGridData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.currentSelectedNcLetter = this.ncLetterListGridData[0];
                this.getAllMemoTextForNcLetter();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.currentSelectedNcLetter = this.ncLetterListGridData[this.ncLetterListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedNcLetter = e.data;
                this.getAllMemoTextForNcLetter();
            }
        };
        
        gridConfig.stateStoring = this.ncLetterListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncLetterListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAllMemoTextForNcLetter(): void {
        if (this.currentSelectedNcLetter) {
            this.ncDispInstAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.dispAttachmentGrp;
            this.ncDiscDescAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.discAttachmentGrp;
            this.ncGetMemoText(this.currentSelectedNcLetter.nclineMtsn, "ncDiscDesc");
            this.ncGetMemoText(this.currentSelectedNcLetter.dispMtsn, "ncDispInst");
        }
    }

    ncGetMemoText(id: number, key: string): void {
        let params = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         id,
            "businessUnit": this.userData.businessUnit
        };
        this.nonconformanceService.getMemoText(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this[key] = data.text;
            }
        });
    }

    setNcLetterModalEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.readOnly = true;
        editorConfig.height = 400;
        setHtmlConfigToComponent(this.ncDiscDescCommentsContainer, editorConfig);
        setHtmlConfigToComponent(this.ncDispInstContainer, editorConfig);
        setHtmlConfigToComponent(this.refToMemoTextContainer, editorConfig);
    }

    getNcLetterListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.vari[0].LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.vari[0].LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'discLineQty',
                "caption":   this.vari[0].DISC_LINE_QTY,

            },
            {
                "alignment": 'center',
                "dataField": 'discCauseCode',
                "caption":   this.vari[0].DISC_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'discDisposition',
                "caption":   this.vari[0].DISC_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.vari[0].DISC_DEFECT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   this.vari[0].DISC_DEFECT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.vari[0].DISC_DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   this.vari[0].DISC_COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   this.vari[0].DISC_PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'corrCode',
                "caption":   this.vari[0].CACO_CORR_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'caCode',
                "caption":   this.vari[0].CACO_CA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispCauseCode',
                "caption":   this.vari[0].DISP_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispDisposition',
                "caption":   this.vari[0].DISP_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'dispLineQty',
                "caption":   this.vari[0].DISP_LINE_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "caption":   this.vari[0].DISP_COST_OF_QUALITY,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalQty',
                "caption":   this.vari[0].WCLS_PHYSICAL_QTY,
            }
        ];
        return columns;
    }

    workFlowActive(): boolean {
        let pwadminExt = this.getPwAdminExt();
        if (this.domain.ncType && this.domain.ncType.enableNcHold && this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowEnabled = (this.domain.ncType.enableNcHold == "T" || this.domain.ncType.activateOutboundWorkflow == "T") ? true : false;
        } else {
            this.isWorkflowEnabled = false;
        }
        if (this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.domain.ncData.ncStatus == "WD" && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit)
                || ( !pwadminExt ||  pwadminExt.allowModifyNcWorkflow === "F");
        } else {
            this.isWorkflowReadOnly = true;
        }
        return this.isWorkflowEnabled;
    }

    getPwAdminExt(): NcPwadminExt {
        let ncPwadmin = this.domain.getPwAdmin();
        if (!ncPwadmin) {
            return null;
        }
        if (!ncPwadmin.ncPwadminExt) {
            ncPwadmin.ncPwadminExt = {
                'allowModifyNcWorkflow': "T"
            };
        }
        return ncPwadmin.ncPwadminExt;
    }

    openWorkflowModal(): void {
        this.currentWorkflow = {};
        this.ncRecord = this.domain.getNcData().ncRecord;
        if (this.ncRecord.ncsn) {
            this.focusId = "";
            //set temp values for NC data for binding
            this.currentWorkflow.operationCode = this.ncRecord.operationCode;
            this.currentWorkflow.stepOrder = this.ncRecord.stepOrder;
            this.currentWorkflow.stepOrderSub = this.ncRecord.stepOrderSub;
            this.currentWorkflow.holdOperationCode = this.ncRecord.holdOperationCode;
            this.currentWorkflow.holdStepOrder = this.ncRecord.holdStepOrder;
            this.currentWorkflow.holdStepOrderSub = this.ncRecord.holdStepOrderSub;
            this.currentWorkflow.reworkOperationCode = this.ncRecord.reworkOperationCode;
            this.currentWorkflow.reworkStepOrder = this.ncRecord.reworkStepOrder;
            this.currentWorkflow.reworkStepOrderSub = this.ncRecord.reworkStepOrderSub;
            showModal('#workflowModal');
        }
    }

    cancelWorkflow(): void {
        hideModal('#workflowModal');
    }

    workflowWarningClickOk(): void {
        showModal('#workflowModal');
    }

    saveWorkflow(): void {
        let params: BaseNonconformanceDTO = {
            "businessUnit":        this.ncRecord.businessUnit,
            "workOrder":           this.ncRecord.workOrder,
            "holdOperationCode":   this.currentWorkflow.holdOperationCode,
            "holdStepOrder":       this.currentWorkflow.holdStepOrder,
            "holdStepOrderSub":    this.currentWorkflow.holdStepOrderSub,
            "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
            "reworkStepOrder":     this.currentWorkflow.reworkStepOrder,
            "reworkStepOrderSub":  this.currentWorkflow.reworkStepOrderSub,
        };

        this.nonconformanceService.validateNcWorkFlow(params).subscribe(data => {
            if (data.message) {
                this.focusId = data.message;
                let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
                this.warningMessage = this.getVariMessage("OP_DOES_NOT_EXIST_ROUTING");
                this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(field));
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                hideModal('#workflowModal');
                if (this.ncRecord.operationCode != this.currentWorkflow.operationCode ||
                    this.ncRecord.stepOrder != this.currentWorkflow.stepOrder ||
                    this.ncRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
                    this.ncRecord.holdStepOrder != this.currentWorkflow.holdStepOrder ||
                    this.ncRecord.holdStepOrderSub != this.currentWorkflow.holdStepOrderSub ||
                    this.ncRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
                    this.ncRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
                    this.ncRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
                    this.ncRecord.operationCode = this.currentWorkflow.operationCode;
                    this.ncRecord.stepOrder = this.currentWorkflow.stepOrder;
                    this.ncRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
                    this.ncRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
                    this.ncRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
                    this.ncRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
                    this.ncRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
                    this.ncRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
                    this.domain.isNcUpdating = true;
                    if (this.domain.isShopFloorNc) {
                        this.ncWorkflowUpdated = true;
                    }
                    this.saveNcData(this.ncRecord);
                }
            }
        });
    }

    stepOrderFindHold(): void {
        this.workFlowStepFind = "hold";
        this.showStepOrderFindForm();
    }

    stepOrderFindRework(): void {
        this.workFlowStepFind = "rework";
        this.showStepOrderFindForm();
    }

    showStepOrderFindForm() {
        this.stepOrderFindForm.loadComponent().then(element => {
            element.showFindForm(this.ncRecord.workOrder);
        });
    }

    stepOrderFindFormGridClickOK(selectedRow: StepOrderFindFormEventType): void {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            if (this.workFlowStepFind == "hold") {
                this.currentWorkflow.holdStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.holdOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.holdStepOrderSub = selectedRow[0].stepOrderSub;
            } else if (this.workFlowStepFind == "rework") {
                this.currentWorkflow.reworkStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.reworkOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.reworkStepOrderSub = selectedRow[0].stepOrderSub;
            }
            this.workFlowStepFind = "";
        }
    }

    checkIfSupplierNeeded(currentLineItem: any, causeCodeList: any[], causeCodePopName: string, modalId: string): boolean {
        if (this.ncType.typeSrRate == 'T' && this.ncType.alwChargeSupplierCauseCode == 'F') {
            let causeCodesWithChargeSup = causeCodeList.filter(row => row.causeCode == currentLineItem[causeCodePopName] && row.chargeV == 'T');
            if (causeCodesWithChargeSup.length > 0 && !this.ncRecord.ncSupplier) {
                this.warningMessage = this.vari[0].IF_YOU_ARE_USING_A_CAUSE_CODE_THAT_HAS_CHARGE_SUPPLIER_WITH_FAILURE_SET_TO_TRUE_YOU_MUST_ENTER_A_SUPPLIER_ON_THE_IDENTIFICATION_TAB;
                showModal('#' + modalId);
                return true;
            }
            return false;
        }
        return false;
    }

    // Getting Purchasing Detail data

    getPurchasingDetailInfo(): void {
        this.purchasingDetailsData = [];
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params: PurchasingDetailRequestDTO = {
                "businessUnit":   ncRecord.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber":       ncRecord.ncPo,
                "poLine":         ncRecord.ncLn
            };
            this.nonconformanceService.getPurchasingDetailForByReceiver(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.purchasingDetailsData = data.receipts || [];
                    showModal("#purchasingDetailModal");
                    this.loadPurchasingDetailGrid();
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show("REQUIRED_FIELD_MISSING_FOR_GETTING_PURCHASING_DETAILS", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridContainer = this.enums.PURCHASING_DETAILS_FOR_NC_CONTAINER;
        this.purchasingDetailGenericName = this.enums.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME;
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig(): TipGridConfig<PurchasingDetailReceipt> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.purchasingDetailGridContainer);
        gridConfig['columns'] = this.getReceiptsGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.purchasingDetailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.purchasingDetailGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getReceiptsGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   this.vari[0].RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.vari[0].PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   this.vari[0].PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   this.vari[0].DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   this.vari[0].TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   this.vari[0].PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   this.vari[0].PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   this.vari[0].PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   this.vari[0].TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   this.vari[0].LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   this.vari[0].QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   this.vari[0].QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   this.vari[0].QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   this.vari[0].QUANTITY_OPEN,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   this.vari[0].QUANTITY_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   this.vari[0].QUANTITY_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   this.vari[0].QUANTITY_SCRAPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   this.vari[0].QUANTITY_MRB,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   this.vari[0].QUANTITY_DESTROYED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   this.vari[0].HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   this.vari[0].HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   this.vari[0].HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    getUserCanViewPage(normalTab: any): boolean {
        return !objectIsEmpty( normalTab ) && normalTab.accessType != 'N';
    }

    openZoomMemoForm(text: string): void {
        this.refToMemoText = text;
        showModal("#zoomMemoForNcLetterModal");
    }

    updateLockStatus(lockSn: number, lockByOther: boolean): void {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    canEditThisRecord(record: any): boolean {
        let setup = this.domain.ncData.ncTypeObject;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.ncStatus == 'WCL'
                && setup.restrictCls == 'T' && !this.isSameLoginIdOrValidApprGrpMember(currentLoginId, record.ncWhoResp, this.enums.MODULE_NAME.NC));
    }

    startStampClickEvent(element: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.data.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    validateNcWorkFlowHoldStatus(ncRecord: Nonconform, serialMasterList: TraceableElementDTO[]): Promise<void> {
        if (!serialMasterList || serialMasterList.length == 0
            || this.domain.ncType.enableNcHold == "F" || !this.domain.isNcCreating) {
            return Promise.resolve();
        } else {
            let serialList = [];
            serialMasterList.forEach(serial => {
                if (!isNullOrEmpty(serial.serialNumber)) {
                    serialList.push(serial.serialNumber);
                }
            });
            let params = {
                "workOrder":     ncRecord.workOrder,
                "operationCode": ncRecord.operationCode,
                "stepOrder":     ncRecord.stepOrder,
                "stepOrderSub":  ncRecord.stepOrderSub,
                "serialList":    serialList,
                "moduleType":    "NC",
                "businessUnit":  this.userData.businessUnit
            };
            // TODO Migration
            // this.domain.findFormLoaded.ncWorkflow = true;
            // setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
            //     openNcWorkflowHoldStatusPrompt(this, params, deferred);
            // }, 0);
        }
        return Promise.resolve();
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    // TODO Migration
    // ncWorkFlowHoldStatusPromptOkClicked() {
    //     this.timeout(() => {
    //         this.domain.findFormLoaded.ncWorkflow = false;
    //     }, 0);
    // }

    checkCommonEligibilityToUpdateConfig(): boolean {
        return lodash.get(this, 'domain.ncTypeObject.allowConfigUpdateRr', null) == 'T'
        && lodash.get(this, 'userData.businessUnitObj.materialTransaction') != 'T'
        && lodash.get(this, 'domain.ncData.seralized', null) == true
        && lodash.get(this, 'userData.menuAccessMap.SNfrmSnConfiguration5.accessType', null) == 'E';
    }

    isDispositionPromptForConfigUpdate(ncLineItem: any, dispCodeList: any): boolean {
        let dispositionCode = lodash.get(ncLineItem, 'disposition');
        let dispCodeObj = dispCodeList.find(item => item.disCode == dispositionCode);
        return dispCodeObj && dispCodeObj.promptForConfigUpdate == 'T';
    }

    isEligibleToInitUpdateTC(ncLineItem: any, dispCodeList: any): boolean  {
        return this.checkCommonEligibilityToUpdateConfig()
        && ncLineItem && ncLineItem.dispPn && ncLineItem.dispPnSn
        && this.isDispositionPromptForConfigUpdate(ncLineItem, dispCodeList);
    }

    async initiateUpdateConfiguration(serialList: string[], ncPartNumber: string, subAssyPartNumber: string, subAssySerialNumber: string): Promise<void> {
        let response = await this.getUpperLevelsForUpdate(serialList, ncPartNumber, subAssyPartNumber, subAssySerialNumber);
        let upperLevels = response.upperLevels;
        let isSuccess = response.isSuccess;
        if (isSuccess) {
            if (upperLevels && upperLevels.length > 0) {
                this.setFieldsForPopulatingUpdateTcModal(upperLevels, serialList, subAssyPartNumber, subAssySerialNumber);
            } else {
                this.domain.updateConfigFromModalPromise();
            }
        }
    }

    async setFieldsForPopulatingUpdateTcModal(upperLevels: SnUpperLevel[], serialList: string[], subAssyPartNumber: string, subAssySerialNumber: string): Promise<void> {
        let isSuccess = await this.getSnPwAdmin();
        if (isSuccess) {
            this.domain.upperLevelsForTcUpdate = upperLevels;
            this.domain.assignedSerialListForTcUpdate = serialList;
            this.domain.subAssyPartNumberForTcUpdate = subAssyPartNumber;
            this.domain.subAssySerialNumberForTcUpdate = subAssySerialNumber;
            this.domain.currentIndexOfSerialForTcUpdate = 0;
            this.domain.updateTcModalOpened = false;
            this.setSubAssyPartAndSerialInMessage();
            this.populateUpdateTcModal();
        }
    }

    populateUpdateTcModal(): void {
        if (this.domain.currentIndexOfSerialForTcUpdate == this.domain.assignedSerialListForTcUpdate.length) {
            hideModal('#updateTraceableConfigModal');
            this.domain.updateConfigFromModalPromise();
        } else {
            let assignSerialNumber = this.domain.assignedSerialListForTcUpdate[this.domain.currentIndexOfSerialForTcUpdate];
            this.domain.currentUpperLevelForTcUpdate = this.domain.upperLevelsForTcUpdate.find(item => item.ulSerialNumber == assignSerialNumber);
            if (this.domain.currentUpperLevelForTcUpdate) {
                this.refreshUpdateTraceableConfigurationModal();
                if (!this.domain.updateTcModalOpened) {
                    this.openUpdateTcModal();
                    this.domain.updateTcModalOpened = true;
                }
            } else {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    async okClickedOnUpdateTcModal(): Promise<void> {
        if (this.isFieldsArePopulatedForAssociatedUpdateOptions()) {
            if (this.domain.updateTcModalRecord.replacePartNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.updateTcModalRecord.replacePartNumber);
            }
            let isSuccess = true;
            if (this.domain.updateTcModalRecord.updateOption != "doNotUpdate") {
                isSuccess = await this.updateTraceableConfiguration(this.domain.currentUpperLevelForTcUpdate);
            }
            if (isSuccess) {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    getUpperLevelsForUpdate(serialList: string[], ncPartNumber: string, subAssyPartNumber: string, subAssySerialNumber: string): Promise<{upperLevels: SnUpperLevel[]; isSuccess: boolean}> {
        let upperLevels = [];
        let isSuccess = false;
        let params: GetUpperLevelForUpdateFromNcRequestDTO = {
            "serialNumberList":    serialList,
            "partNumber":          ncPartNumber,
            "subAssyPartNumber":   subAssyPartNumber,
            "subAssySerialNumber": subAssySerialNumber,
            "businessUnit":        this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getUpperLevelListForUpdateFromNc(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                isSuccess = false;
            } else {
                upperLevels = data.snUpperLevelList;
                isSuccess = true;
            }
            return {
                "upperLevels": upperLevels,
                "isSuccess":   isSuccess
            };
        });
    }

    async updateTraceableConfiguration(upperLevel: SnUpperLevel): Promise<boolean> {
        let isSuccess = true;
        let params: UpdateTraceableConfigurationFromNcRequestDTO = {
            "ulsn":                upperLevel.ulsn,
            "ulRev":               upperLevel.ulRev,
            "subAssyPartNumber":   this.domain.subAssyPartNumberForTcUpdate,
            "subAssySerialNumber": this.domain.subAssySerialNumberForTcUpdate,
            "replacePartNumber":   lodash.get(this, 'domain.updateTcModalRecord.replacePartNumber'),
            "replaceSerialNumber": lodash.get(this, 'domain.updateTcModalRecord.replaceSerialNumber'),
            "ncsn":                lodash.get(this, 'domain.ncData.ncsn'),
            "ncType":              lodash.get(this, 'domain.ncData.ncType'),
            "ncTypeRev":           lodash.get(this, 'domain.ncData.ncTypeRev'),
            "ncBusinessUnit":      lodash.get(this, 'domain.ncData.businessUnit'),
            "updateOption":        lodash.get(this, 'domain.updateTcModalRecord.updateOption'),
            "businessUnit":        this.userData.businessUnit
        };
        let data = await firstValueFrom(this.nonconformanceService.updateTraceableConfigurationFromNc(params)).then(res => res);
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            if (data.message == "ASSOCIATED_UPPER_LEVEL_TRACEABLE_CONFIGURATION_IS_LOCKED_AND_CANNOT_BE_UPDATED") {
                isSuccess = true;
            } else {
                isSuccess = false;
            }
        }
        return isSuccess;
    }

    refreshUpdateTraceableConfigurationModal(): void {
        this.domain.updateTcModalRecord = {};
        this.domain.updateTcModalRecord.updateOption = "removeLlSerialNumber";
    }

    setSubAssyPartAndSerialInMessage(): void {
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.vari[0].TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION;
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.vari[0].REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
    }

    isFieldsArePopulatedForAssociatedUpdateOptions(): boolean {
        let isPopulated = true;
        if (isNullOrEmptyString(this.domain.updateTcModalRecord.replaceSerialNumber) && this.isReplaceSerialNumEnabled()) {
            isPopulated = false;
            this.tipSharedService.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_SERIAL_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replaceSerialId').trigger('focus'));
        } else if (isNullOrEmptyString(this.domain.updateTcModalRecord.replacePartNumber) && this.isReplacePartNumEnabled()) {
            isPopulated = false;
            this.tipSharedService.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_PART_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replacePartId').trigger('focus'));
        }
        return isPopulated;
    }

    isReplaceSerialNumEnabled(): boolean {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlSerialNumber" || this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber";
    }

    isReplacePartNumEnabled(): boolean {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber" && this.domain.snPwAdmin && this.domain.snPwAdmin.allowChangeNontraceFields == 'T';
    }

    updateConfigOptionChanged(): void {
        this.domain.updateTcModalRecord.replaceSerialNumber = null;
        if (this.isReplacePartNumEnabled()) {
            this.domain.updateTcModalRecord.replacePartNumber = this.domain.subAssyPartNumberForTcUpdate;
        } else {
            this.domain.updateTcModalRecord.replacePartNumber = null;
        }
    }

    openUpdateTcModal(): void {
        showModal('#updateTraceableConfigModal');
    }

    //get SN PwAdmin Data
    getSnPwAdmin(): Promise<boolean> {
        let isSuccess = false;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getSnPwAdmin(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snPwAdmin = data.snPwadmin;
                isSuccess = true;
            }
            return isSuccess;
        });
    }

    cancelClickedOnUpdateTcModal(): void {
        this.domain.currentIndexOfSerialForTcUpdate++;
        this.populateUpdateTcModal();
    }

    // TODO Migration
    openPartNumberFindFromUpdateTC() {
        // this.domain.findFormLoaded.partNumber = true;
        // this.domain.updateTcModalRecord.isFromUpdateTcModal = true;
        // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
        //     openPartNumberFindForm( this, true );
        // }, 0);
    }

    partNumberFindFormGridClickOK (selectedRow) {
        // hideModal('#partNumberQuery');
        // if (this.domain.updateTcModalRecord.isFromUpdateTcModal) {
        //     this.domain.updateTcModalRecord.replacePartNumber = selectedRow[0].partNumber;
        //     this.domain.updateTcModalRecord.isFromUpdateTcModal = false;
        // }
    }

    openSerialAssignFindForm(): void {
        this.serialAssignFindForm.loadComponent().then()
        this.serialAssignFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    serialAssignFindFormGridClickOK(selectedRow: SerialAssignFindFormEventType): void {
        if (selectedRow[0] && selectedRow[0].serialnum) {
            this.domain.updateTcModalRecord.replaceSerialNumber = selectedRow[0].serialnum;
        }
    }

    getDocRevision(ncLineItem: any, ncLineList: any): any {
        let docRevision = 0;
        if (ncLineItem && ncLineList) {
            for (let i = 0; i < ncLineList.length; i++) {
                if (ncLineItem.ncLetter == ncLineList[i].ncLetter && (ncLineList[i].lineNumber ? ncLineItem.lineNumber == ncLineList[i].lineNumber : true)) {
                    docRevision = ncLineList[i].revision;
                    break;
                }
            }
        }
        return docRevision;
    }

    setCustomElementsReadOnlyLogic(isReadOnly: boolean): void {
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById.get(key).isCustomElement) {
                    this.lookUpUIElementById.get(key).isReadOnly = isReadOnly;
                    if (this.lookUpUIElementById.get(key).elementType == 'attachmentbarWithTextarea') {
                        this.lookUpUIElementById.get(key).attachmentSettings.isViewOnly = isReadOnly;
                    }
                }
            }
        }
    }
    
    getTaskPlanTemplates(disposition: string): Promise<NcTaskPlanTemplateResponseDTO[]> {
        this.ncRecord = this.domain.getNcData().ncRecord;
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  disposition,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getTaskPlanTemplate(request))
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.taskPlanTemplates;
                }
            });
    }

    getNcTypeTaskPlanTemplates(): Promise<NcTypeTaskPlanTemplate[]> {
        this.ncData = this.domain.getNcData();
        let request: NCTypeTaskPLanTemplateRequestDTO = {
            "ncType":           this.ncData.ncType,
            "dispositionCodes": [],
            "businessUnit":     this.userData.businessUnit
        };
        lodash.forEach(this.ncData.ncPreDispCodes, (dispCodes) => {
            request.dispositionCodes.push(dispCodes.disCode);
        });
        return firstValueFrom(this.nonconformanceService.getNcTypeTaskPlanTemplates(request))
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.ncTypeTaskPlanTemplates;
                }
            });
    }

    checkDispositionCodeTaskPlanRelExists(disposition: any, ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[]) {
        let dispCodeRelExist = 'F';
        lodash.forEach(ncTypeTaskPlanTemplates, (property) => {
            if (lodash.get(property, "disposition") === disposition) {
                dispCodeRelExist =  'T';
            }
        });
        return dispCodeRelExist;
    }

    isNCDescriptionTaskPlanTextRequired(detailTaskPlanReq: string, disposition: any, ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[]) {
        this.ncRecord = this.domain.getNcData().ncRecord;
        return detailTaskPlanReq === 'T' && (!this.domain.getNcType().activateTaskPlanningDis || this.domain.getNcType().activateTaskPlanningDis === 'F')
        && this.checkDispositionCodeTaskPlanRelExists(disposition, ncTypeTaskPlanTemplates) === 'T';
    }

    disableIconsForViewOnlyUsers(allElements: TipQaUiElement[][]) {
        if (this.isFromNcUIConfig && this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            allElements.forEach(elements => {
                uiLayoutUtils.disableValidationIcons(elements);
            });
        }
    }
}
