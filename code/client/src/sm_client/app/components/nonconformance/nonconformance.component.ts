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
import { isNullOrUndefined, isNullOrEmpty } from '../../utils/objectUtils';
import { CustomElementGetRequestDTO } from '../../common/dataservice/dto/customElementGetRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from '../../common/dataservice/dto/memoResponseDTO.model';
import { frmtDateToDate } from '../../utils/dateUtils';
import { NcCustomData } from '../../common/dataservice/domain/ncCustomData.model';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { CustomElementDTO } from '../../common/dataservice/dto/customElementDTO.model';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { SaveLabelDataRequestDTO } from '../../common/dataservice/dto/saveLabelDataRequestDTO.model';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { EmailDataType, TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NcReportRequestDTO } from '../../common/dataservice/dto/ncReportRequestDTO.model';
import { VendorContactInfoRequestDTO } from '../../common/dataservice/dto/vendorContactInfoRequestDTO.model';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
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
import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
import { ReassignNcRequestDTO } from '../../common/dataservice/dto/reassignNcRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TraceableElementDTO } from '../../common/dataservice/dto/traceableElementDTO.model';
import { NonconformSplitTraceRequestDTO } from '../../common/dataservice/dto/nonconformSplitTraceRequestDTO.model';
import { NonconformSplitLetterRequestDTO } from '../../common/dataservice/dto/nonconformSplitLetterRequestDTO.model';
import { Ncline } from '../../common/dataservice/domain/ncline.model';
import { NcTypeExtDTO } from '../../common/dataservice/dto/ncTypeExtDTO.model';
import { NcKeyDataDTO } from '../../common/dataservice/dto/ncKeyDataDTO.model';
import Query from "devextreme/data/query"
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';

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
	focusId: string = null;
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
    ncRecord: NonconformanceDTO;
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
    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    @ViewChild(TipSfeClockComponent) tipSfeClockComponent: TipSfeClockComponent;
    @ViewChild('ncTypeGrid') ncTypeGrid: GridComponent;
    @ViewChild('forceReassignGrid') forceReassignGrid: GridComponent;
    @ViewChild('splitLetterGrid') splitLetterGrid: GridComponent;
    @ViewChild('splitGrid') splitGrid: GridComponent;
    @ViewChild('modifyKeyDataGrid') modifyKeyDataGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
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
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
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
    prepareElementToDisplay(element: CustomElementDTO, isFieldsReadOnly: boolean, isForAuditTrail: boolean): TipQaUiElement {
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

    openZoomMemoForm(text: string) {
		// TODO: Migration
        // this.refToMemoText = text;
        // angular.element("#zoomMemoForNcLetterModal").modal("show");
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
        let self = this;
        this.tipSharedService.angularDataService.getSfeClockState().subscribe(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.sfeClockState = data.clock;
                self.domain.externalDomain.sfeClockState = data.clock;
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
        this.ncRecord = this.domain.getNcData();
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
        let self = this;
        this.nonconformanceService.splitNcTraceable(params).subscribe(data => {
            $log.info("splitNcTraceable result: ", data);
            if (data.message) {
                self.tipSharedService.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.setNcData(data.nonconformanceDTO);
                self.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                self.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                self.splitByChoices();
                self.letterLists = null;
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
                let self = this;
                this.nonconformanceService.splitNcLetter(params).subscribe(data => {
                    $log.info("splitNcLetter result: ", data);
                    if (data.message) {
                        self.tipSharedService.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.setNcData(data.nonconformanceDTO);
                        self.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                        self.clearSelectedLetterAndLine();
                        this.domain.dispatchEvent('NC_RECORD_CHANGED');
                        self.navigateToIdentification(null, true);
                        self.splitByChoices();
                        self.letterLists = null;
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

    getKeyDataGridConfig() {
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

    allowKeyDataFirst() {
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

    allowKeyDataPrev() {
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

    allowKeyDataNext() {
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

    allowKeyDataLast() {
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

    canSaveKeyData() {
        return this.keyDataModified;
    }

    canCancelKeyData() {
        return this.keyDataModified;
    }

    firstKeyData() {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData() {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData() {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData() {
        let dataGrid = this.modifyKeyDataGrid.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData() {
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

    cancelKeyDataChanges() {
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

    saveKeyDataToDb() {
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
    
    drilldownAssignedTo() {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.headerInfo.ncWhoResp,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    drilldownRevisedBy() {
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

    showNcAuditTrails() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("NC", this.domain.headerInfo.ncsn, this.domain.headerInfo.businessUnit)
            })
    }

    canViewDiscrepancy() {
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
}
