// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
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
import { isNullOrUndefined } from '../../utils/objectUtils';
import { CustomElementGetRequestDTO } from '../../common/dataservice/dto/customElementGetRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from '../../common/dataservice/dto/memoResponseDTO.model';
import { frmtDateToDate } from '../../utils/dateUtils';
import { NcCustomData } from '../../common/dataservice/domain/ncCustomData.model';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { CustomElementDTO } from '../../common/dataservice/dto/customElementDTO.model';
import { showModal } from '../../utils/htmlComponentUtils';
import { SaveLabelDataRequestDTO } from '../../common/dataservice/dto/saveLabelDataRequestDTO.model';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { EmailDataType, TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NcReportRequestDTO } from '../../common/dataservice/dto/ncReportRequestDTO.model';
import { VendorContactInfoRequestDTO } from '../../common/dataservice/dto/vendorContactInfoRequestDTO.model';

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
	ncCaTypeGridContainer: string;
	ncSubscriptionGridContainer: string;
	keyDataGridContainer: string;
	forceReassignContainer: string;
	splitGridContainer: string;
	splitLetterContainer: string;
	ncTypeListGridData: any = [];
	ncSubscriptionGridData: any = [];
	ncSubscriptionGridConfig: any = null;
	ncSubscriptionModified: boolean = false;
	ncSubscriptionModifiedRow: any = null;
	ncSubscriptionSavedRow: any = null;
	keyDataGridConfig: any = null;
	keyDataGridData: any = [];
	keyDataCurrentData: any = [];
	keyDataOriginalData: any = [];
	keyDataModified: boolean = false;
	keyDataModifiedRow: any = null;
	keyDataSavedRow: any = null;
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
    labelType: string;
    filterNcTypeProccessReportListBystatus: any;

    
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;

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
}
