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

type processReportType = {
	letters?: string[];
	reportType?: string;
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
	ncsn: number;
	isFromNcUIConfig: boolean;
	customElementData: any;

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
            "moduleSn":     this.ncsn,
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
}
