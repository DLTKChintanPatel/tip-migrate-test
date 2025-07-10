'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, DoCheck, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { GtMasterCommonController } from "./gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtMasterService } from "./gtMaster.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ExtendedGtMaster, GtMasterDomain } from "./gtMaster.domain";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GtMasterDeleteReactivetDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterDeleteReactiveDTO.model';
import { CopyWizardGtmasterRecordsSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/copyWizardGtmasterRecordsSaveRequestDTO.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GtTypeDomain } from '../gtType/gtType.domain';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtMasterReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterReportRequestDTO.model';
import { TipEmailReportComponent } from '../../tipBasicComponents/tip-email-report/tip-email-report.component';
import { TipNavigationEvent } from '../../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
import { GtMasterResponseListDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterResponseListDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { gtMasterGridViewState } from './gtMasterGridview/gtMasterGridview.state';
import { GtMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterResponseDTO.model';

type ProcessReportOption = {
    reportOption?: string;
    showSqlQueryOnReport?: boolean;
}

@Component({
    selector: 'gt-master',
    templateUrl: './gtMaster.html'
})
export class GtMasterComponent extends GtMasterCommonController implements OnInit, OnDestroy, DoCheck {
    processReport: ProcessReportOption = {};
    watchValue: string;
    isCopyWizardToolNumEditable: boolean;
    gtListForReport: GtMasterResponseDTO[];

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    constructor(public gtMasterService: GtMasterService, 
        public domain: GtMasterDomain, 
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain) {
        super('gtMaster', gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain);
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.focusId = "";
        this.domain.allAttachmentBarSettings = [];
        if (!this.vari) {
            this.initLanguage();
        }

        this.domain.viewOnly = false;
        this.getAssetStatusList();
        this.getStockRoomLocationsList();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngDoCheck(): void {
        if (!lodash.isEqual(this.watchValue, this.userData.gtData.gtype + '#' + this.userData.gtData.stockRoom)) {
            this.watchValue = this.userData.gtData.gtype + '#' + this.userData.gtData.stockRoom;
            this.domain.initialize();
            if (this.domain.addCol && this.domain.addCol.gtTypeStockroom) {
                this.domain.addCol.gtTypeStockroom.gtType = this.userData.gtData.gtype;
                this.domain.addCol.gtTypeStockroom.stockroom = this.userData.gtData.stockRoom;
            }
        }
    }

    triggerSave() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent('SAVE_DATA');
        });
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.newRecord) {
                if (this.domain.currentSelectedRecord) {
                    this.domain.saveCancel();
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    this.domain.dispatchEvent('CANCEL_DATA');
                } else {
                    this.domain.saveCancel();
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    this.navToQueryTab();
                }
            } else {
                this.domain.saveCancel();
                this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                this.domain.dispatchEvent('CANCEL_DATA');
                this.unlockGtMaster(this.domain.gtMaster.toolNum);
            }
            this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
        });
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab(true, { "creationInitiated": true });
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal('#cmWarningDelete');
    }

    getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut: string, gtStatusCode: string) {
        let messageKey = '';
        if (warnDeletingCheckedOut === 'M') {
            switch (gtStatusCode) {
                case 'OC':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_CUSTOMER';
                    break;
                case 'OE':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_BY_EMPLOYEE';
                    break;
                case 'OS':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_SUPPLIER';
                    break;
                case 'TO':
                    messageKey = 'DO_YOU_WISH_TO_CONTINUE_ASSET_NUMBER_IS_CURRENTLY_TRANSFERRED_OUT';
                    break;
                default:
                    break;
            }
        } else {
            switch (gtStatusCode) {
                case 'OC':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_CUSTOMER';
                    break;
                case 'OE':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_BY_EMPLOYEE';
                    break;
                case 'OS':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_CHECKED_OUT_TO_SUPPLIER';
                    break;
                case 'TO':
                    messageKey = 'CANNOT_DELETE_ASSET_NUMBER_IS_CURRENTLY_TRANSFERRED_OUT';
                    break;
                default:
                    break;
            }
        }
        return messageKey;
    }

    isStatusCheckedOut(gtStatusCode: string) {
        return [ 'OC', 'OE', 'OS', 'TO' ].includes(gtStatusCode);
    }

    showWarningBeforDeleting() {
        let warnDeletingCheckedOut = lodash.get(this.userData, 'gtData.gtTypeObj.warnDeletingCheckedOut');
        let gtStatusCode = lodash.get(this.domain, 'currentSelectedRecord.gtStatusCode');
        let outStatus = this.isStatusCheckedOut(gtStatusCode);

        if (warnDeletingCheckedOut === 'M' && outStatus) {
            let messageKey = this.getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut, gtStatusCode);
            let message = this.getVariMessage(messageKey);
            message = message.replace('%1%', this.domain.currentSelectedRecord.toolNum);
            this.messageDialogBoxService
                .show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSegment();
                    }
                });
        } else if (warnDeletingCheckedOut === 'P' && outStatus) {
            let messageKey = this.getWarnMessageKeyForCheckedOut(warnDeletingCheckedOut, gtStatusCode);
            let message = this.getVariMessage(messageKey);
            message = message.replace('%1%', this.domain.currentSelectedRecord.toolNum);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.deleteSegment();
        }
    }

    deleteSegment() {
        let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.gtmaster.gtmastergridview' && this.domain.multipleSelectedRecords && this.domain.multipleSelectedRecords.length > 0) {
            toolNums = this.domain.multipleSelectedRecords.map(gtMasterRecord => {
                return gtMasterRecord.toolNum;
            });
        }
        let params: GtMasterDeleteReactivetDTO = {
            "businessUnit": this.userData.businessUnit,
            "toolNums":     toolNums,
            "isDeleting":   true
        };

        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message == "RECORD_NOT_FOUND") {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage += ' (' + data.toolNums.join(',') + ')';
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setDeletionPerformed(true, this.domain.headerToolNum);
                    this.uiRouter.stateService.go(gtMasterGridViewState.name, {}, {"reload": gtMasterGridViewState.name});
                }
                
        
                // this.domain.multipleSelectedRecords = null;
                // this.domain.originalGridData = this.domain.originalGridData.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                // this.domain.currentGridResults = this.domain.currentGridResults.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                // if (this.domain.currentGridResults.length > 0) {
                //     if (this.domain.currentRecordIndex == 0) {
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     } else if (this.domain.currentRecordIndex >= this.domain.currentGridResults.length) {
                //         this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     } else {
                //         this.domain.currentRecordIndex--;
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     }
                //     this.domain.saveCancel();
                //     //setTimeout(() => {
                //         this.domain.dispatchEvent('DELETE_DATA');
                //     //}, 100);
                // } else {
                //     this.domain.currentSelectedRecord = {};
                //     this.domain.saveCancel();
                //     this.navToQueryTab();
                // }
                // this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
            });
    }

    reactivateSegment() {
        let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.gtmaster.gtmastergridview' && this.domain.multipleSelectedRecords && this.domain.multipleSelectedRecords.length > 0) {
            toolNums = this.domain.multipleSelectedRecords.map(gtMasterRecord => {
                return gtMasterRecord.toolNum;
            });
        }
        let params: GtMasterDeleteReactivetDTO = {
            "businessUnit":   this.userData.businessUnit,
            "toolNums":       toolNums,
            "isReactivating": true,
        };
        this.deleteReactiveGtMaster(params)
            .then(data => {
                $log.info('deleteReactiveGtMaster: ', data);
                if (data.message == "RECORD_NOT_FOUND") {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage += ' (' + data.toolNums.join(',') + ')';
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setDeletionPerformed(true, this.domain.headerToolNum);
                    this.uiRouter.stateService.go(gtMasterGridViewState.name, {}, {"reload": gtMasterGridViewState.name});
                }
                // this.domain.multipleSelectedRecords = null;
                // this.domain.originalGridData = this.domain.originalGridData.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                // this.domain.currentGridResults = this.domain.currentGridResults.filter(gtMasterRecord => !toolNums.includes(gtMasterRecord.toolNum));
                // if (this.domain.currentGridResults.length > 0) {
                //     if (this.domain.currentRecordIndex == 0) {
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     } else if (this.domain.currentRecordIndex >= this.domain.currentGridResults.length) {
                //         this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     } else {
                //         this.domain.currentRecordIndex--;
                //         this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                //     }
                //     this.domain.saveCancel();
                //     this.domain.dispatchEvent('RECORD_REFRESHED');
                // } else {
                //     this.domain.currentSelectedRecord = {};
                //     this.domain.saveCancel();
                //     this.navToQueryTab();
                // }
                // this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
            });
    }

    // prevRecord() {
    //     if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
    //         this.domain.currentRecordIndex = 0;
    //         this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
    //         this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
    //         this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    //     }
    // }

    setRecord(record: ExtendedGtMaster) {
        this.domain.currentSelectedRecord = record;
        this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
        this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    navigateGtRecord(data: TipNavigationEvent): void {
        const newGtMaster = this.domain.getListGridHeaderPageResults()[data.index];
        this.setRecord(newGtMaster);
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.gridStateInfo.selectedHeaderRowIndex > 0;
    }

    allowNext() {
        const headerPageResults = this.domain.getListGridHeaderPageResults();
        return this.domain.saveDataDisable && this.domain.gridStateInfo.selectedHeaderRowIndex < (headerPageResults.length - 1);
    }

    areNavigationButtonsHidden(): boolean {
       return this.tipSharedService.stateInfoService.getCurrentState() == "app.gtmaster.gtmastergridview";
	}

    navToListTab() {
        this.tipSharedService.uiRouter.stateService.go('app.gtmaster.gtmastergridview');
    }

    navToQueryTab() {
        this.tipSharedService.uiRouter.stateService.go('app.gtmaster.gtmastergridview');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateGTMaster(params) {
        return firstValueFrom(this.gtMasterService.saveUpdateGTMaster(params)).then(result => result);
    }

    deleteReactiveGtMaster(params: GtMasterDeleteReactivetDTO) {
        return firstValueFrom(this.gtMasterService.deleteReactiveGtMaster(params)).then(result => result);
    }

    checkEnableLock () {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("app.gtmaster.gtmastergridview") ||
            this.tipSharedService.stateInfoService.getCurrentState().includes('app.gtmaster.gtmastertoolusage') ||
            this.tipSharedService.stateInfoService.getCurrentState().includes('app.gtmaster.gtmasterviewtransaction') ||
            this.tipSharedService.stateInfoService.getCurrentState().includes("app.gtmaster.gtmasterrevisionhistory")) {
            return false;
        } else {
            return true;
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    triggerCopy() {
        this.domain.copyWizardNewRecordAssetNumber = this.getDefaultToolNum();
        this.isCopyWizardToolNumEditable = this.isToolNumEditable();
        showModal('#copyWizardFormView');
    }

    warningClickOk() {
        this.doFocus();
    }

    validNewGtMasterRecord() {
        let warningMessage = null;
        if (this.domain.copyWizardNewRecordAssetNumber.toUpperCase() === "") {
            warningMessage = this.vari[0].EMPTY_ASSET_NUMBER_WARNING_MESSAGE;
        }
        if(this.domain.copyWizardNewRecordAssetNumber !== this.getDefaultToolNum()) {
            this.domain.originalGridData.forEach(element => {
                if (element.toolNum === this.domain.copyWizardNewRecordAssetNumber.toUpperCase()) {
                    warningMessage = this.vari[0].DUPLICATE;
                }
            });
        }

        if (warningMessage) {
            this.focusId = 'newAssetNumberInput';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        } else {
            return true;
        }
    }

    storeNewCopy() {
        if (this.validNewGtMasterRecord()) {
            let newGtMasterRecord = lodash.cloneDeep(this.domain.currentSelectedRecord) as GtMasterRequestDTO;
            newGtMasterRecord.toolNum = this.domain.copyWizardNewRecordAssetNumber.toUpperCase();
            newGtMasterRecord.isNew = true;
            newGtMasterRecord.calStatus = "N";
            newGtMasterRecord.fromCopyWizard = "T";
            newGtMasterRecord.sourceToolNum = this.domain.currentSelectedRecord.toolNum;
            newGtMasterRecord.gtMasterMtsn = 0;
            newGtMasterRecord.attachmentGrp = 0;
            newGtMasterRecord.catalogMtsn = 0;
            newGtMasterRecord.toolLimitationMtsn = 0;
            newGtMasterRecord.toolLimitationAttachGrp = 0;
            this.changeDateFormatForSaving(newGtMasterRecord);

            this.gtMasterService.validateGtMaster(newGtMasterRecord).subscribe(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message == "DUPLICATE_GTMASTER") {
                        this.warningMessage = this.vari[0].DUPLICATE_GTMASTER;
                        showModal('#warningMessGTMasterIdentification');
                    } else {
                        let isFromCopyWizard = true;
                        this.handleValidationErrors(message, isFromCopyWizard);
                    }
                } else {
                    this.domain.copyWizardNewRecordList.push(newGtMasterRecord);
                    let warningMessage = this.vari[0].ASSET_HAS_BEEN_ADDED_IN_QUEUE_TO_BE_COPIED;
                    warningMessage = warningMessage.replace("%1%", this.domain.copyWizardNewRecordAssetNumber.toUpperCase());
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.copyWizardNewRecordAssetNumber = this.getDefaultToolNum();
            });
        }
    }

    discardAllCopy() {
        let warningMessage = this.vari[0].CONFIRM_DISCARD_ASSET_RECORDS_TO_BE_COPIED;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clearAllCopy();
                    hideModal('#copyWizardFormView');
                }
            });
    }

    clearAllCopy() {
        this.domain.copyWizardNewRecordList = [];
        this.domain.copyWizardNewRecordAssetNumber = this.getDefaultToolNum();
    }

    saveAllNewCopy() {
        let params: CopyWizardGtmasterRecordsSaveRequestDTO = {
            'copyWizardGtMasterRecordList': this.domain.copyWizardNewRecordList,
            'businessUnit':                 this.userData.businessUnit
        };
        let warningMessage = this.vari[0].GT_MASTER_COPY_WIZARD_END_SESSION_WARNING_MESSAGE;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.gtMasterService.saveCopyWizardGtMasterRecords(params).subscribe(result => {
                    let data = result as any;
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.responseMessages && data.responseMessages.length > 0) {
                            let message = this.vari[0].COPY_STATUS + "\n";
                            // let errorMsg = JSON.parse(data.message);
                            data.responseMessages.forEach(response => {
                                message += "\n" + this.vari[0].TOOL_NUMBER;
                                message += ": " + response.toolNum;
                                message += "  Status: ";
                                message += response.message ? this.vari[0].FAIL : this.vari[0].PASS;
                            });
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.clearAllCopy();
                            this.tipSharedService.uiRouter.stateService.go("app.gtmaster.gtmastergridview", { "refreshData": true }, { "reload": "app.gtmaster.gtmastergridview" } );
                        }
                    }
                });
            }
        });
    }

    openReportModal() {
        this.processReport = {
            'reportOption':         'currentRecord',
            'showSqlQueryOnReport': false
        };
        showModal('#GtMasterReportModal');
    }

    emailReport() {
        this.tipEmailReportComponent.openEmailReport({emailClass: "GtMasterReportRequestDTO", emailParams: this.prepParamsForReport()});
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let params = this.prepParamsForReport();
            if (params && params.toolNumList && params.toolNumList.length) {
                this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/getGtMasterReport', fields: this.prepParamsForReport()});
            }
        }
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("GT_MASTER", this.domain.currentSelectedRecord.toolNum, this.userData.businessUnit)
            })
    }

    async loadListForReportDownload(): Promise<GtMasterResponseDTO[]> {
        const params = {...this.domain.lastQuery, exportingData: true};
        const data = await firstValueFrom(this.gtMasterService.getGtMasterListData(params as QueryRequestDTO));
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return data.gtMasterResponseList ?? [];
    }

    async validateRequestData(): Promise<boolean>{
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        if (this.processReport.reportOption == "currentRecord"
            && (this.objectIsEmpty(this.domain.currentSelectedRecord)
                || !this.domain.currentSelectedRecord.toolNum)) {
            isValid = false;
        }
        this.gtListForReport = await this.loadListForReportDownload();
        if (this.processReport.reportOption != "currentRecord" && this.objectIsEmpty(this.gtListForReport)) {
            isValid = false;
        }
        return isValid;
    }

    prepParamsForReport(): GtMasterReportRequestDTO {
        let params: GtMasterReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            "toolNumList": []
        };
        if (this.processReport.reportOption == "currentRecord") {
            params.toolNumList = [];
            params.toolNumList.push(this.domain.currentSelectedRecord.toolNum);
        } else {
            params.toolNumList = this.gtListForReport?.map(item => item.toolNum);
        }
        return params;
    }

    printLabel() {
        this.domain.dispatchEvent('GT_MASTER_PRINT_LABELS');
    }
}
