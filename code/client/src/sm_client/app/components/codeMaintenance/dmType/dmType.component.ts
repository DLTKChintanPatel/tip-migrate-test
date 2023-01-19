'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { DmTypeCommonController } from "./dmTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmTypeDomain } from "./dmType.domain";
import { DmTypeService } from "./dmType.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
import { DmTypeHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeHistoryRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import $log from 'hlog';
import { DmTypePageHeaderRequestDTO } from "src/sm_client/app/common/dataservice/domain/dmTypePageHeaderRequestDTO.model";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationServiceAngular/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { DmTypeHist } from "src/sm_client/app/common/dataservice/domain/dmTypeHist.model";
@Component({
	selector: 'dm-type',
    templateUrl: './dmType.html'
  })
export class DmType extends DmTypeCommonController implements OnInit, OnDestroy {
    dmTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    useHistory: string = "";
    newDMType: boolean = false;

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, dmTypeService: DmTypeService) {
        super("dmType", domain, tipSharedService);

        this.dataService = tipSharedService.dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.dmTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.newDMType = false;
        this.domain.allAttachmentBarComponent = [];
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.dmTypeService = dmTypeService;
        this.domain = domain;

        if (!this.vari) {
            this.initLanguage();
        }
    }

    ngOnInit(): void {
        super.onInit();
        
        if (this.userData.menuAccessMap.DMfrmDmType651) {
            if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "E") {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "V") {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        super.activate();
        if (!this.uiRouter.globals.current.name.includes('app.nctypesetup.nctypesetupuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService() {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

    isSelectingNewLanguageAllowed(): boolean {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled(): boolean {
        return this.userData.isWebAdmin;
    }

    saveAllChanges(): void {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveData());
        }
    }

    // save data
    saveData(): void {
        // let dmTypeReq: DmTypePageHeaderRequestDTO = {};
        // // this.setCommentTextInReqObj(dmTypeReq);

        this.formateDateToFrmtDate();
        if (!this.domain.dmType.dmTypePk) {
            if (!this.domain.dmType.dmTypeCode || this.domain.dmType.dmTypeCode.length < 2) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DM_TYPE;

                this.showWarningMessage("PLEASE_ENTER_VALID_DM_TYPE").then(() => {
                    this.doFocus("#dmTypeCode");
                });
                return;
            } else if (!this.validateDispositionForce()) {
                return;
            }
            // dmTypeReq = this.domain.dmType;
            // dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
        } else {
            // dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk ? this.domain.dmType.dmTypePk : 0;
            // dmTypeReq.businessUnit = this.domain.dmType.businessUnit;
        }
        if (!this.domain.validNotificationTemplate) {
            this.showWarningMessage("INVALID_NOTIFICATION_TEMPLATE");
            return;
        }
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            let params: DmTypePageHeaderRequestDTO = this.domain.dmType as DmTypeHist;
            if (params.dmTypePk === 0) {
                this.newDMType = true;
            } else {
                this.newDMType = false;
            }
            params.useHistory = this.useHistory;
            this.dmTypeService.saveOrUpdateDmType(params).subscribe(data => {
                if (data.message == "DUPLICATE_DMTYPE_CODE") {
                    this.showWarningMessage("DUPLICATE_DMTYPE_CODE");
                } else if (data.message == "DUPLICATE_DMTYPE_CODE_IN_HIST") {
                    this.messageDialogBoxService.show(getVariMessage(this.vari, "DUPLICATE_DMTYPE_CODE_IN_HIST"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.setHistoryToData();
                        } else {
                            this.saveNoHist();
                        }
                    });
                } else if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.dmType) {
                        this.useHistory = "";
                        this.domain.dmType = data.dmType;
                        this.domain.dmTypeOriginal = lodash.cloneDeep(this.domain.dmType);
                        if (!this.newDMType) {
                            this.domain.dmTypeListGridData[this.domain.currentRecordIndex] = data.dmType;
                            let index = this.domain.originalGridData.findIndex(x => x.dmTypePk === this.domain.dmTypeOriginal.dmTypePk);
                            this.domain.originalGridData[index] = data.dmType;
                        } else {
                            this.domain.dmTypeListGridData.push(data.dmType);
                            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
                            if (data.dmTypesToEdit) {
                                this.userData.allowDenyMap.DMTypesEdit = data.dmTypesToEdit;
                            }
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.edited = false;
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.resetDMType();
            this.domain.localizationService.cancelChanges();
            this.useHistory = "";
            this.domain.validNotificationTemplate = true;
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.dispatchEvent('SELECTED_ROW_CHANGED');
        });
    }

    createNewDMType(): void {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.uiRouter.stateService.go('app.dmtype.dmtypeactivation', { "focus": "dmTypeCode" }, { "reload": 'app.dmtype.dmtypeactivation' });
    }

    deleteRecord(): void {
        if (this.domain.dmType && this.domain.dmType.dmTypePk > 0) {
            this.messageDialogBoxService.show(getVariMessage(this.vari, "DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteDMType();
                }
            });
        }
    }

    prevRecord(): void {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord(): void {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.dmTypeListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord(): void {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord(): void {
        if (this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
            this.setRecord(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: any): void {
        this.domain.setDMType(record);
        this.isDMTypeModuleViewOnly();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev(): boolean {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.dmTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex < (this.domain.dmTypeListGridData.length - 1)) ? true : false;
    }

    dataModified(): void {
        this.domain.saveDataDisable = false;
    }

    setHistoryToData(): void {
        this.useHistory = "T";
        let params: DmTypeHistoryRequestDTO = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dmTypeService.getDmTypeHistoryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {

                this.domain.dmType = !listNullOrEmpty(data.dmTypeHistList) ? data.dmTypeHistList[0] : null;
                this.domain.dmType.revision = this.domain.dmType.revision + 1;
                if (data.dmTypeExtHistList.length > 0) {
                    this.domain.dmType.dmTypeExtHist = data.dmTypeExtHistList[0];
                } else {
                    this.domain.dmType.dmTypeExtHist = {
                        "useEmailForDm":        this.userData.businessUnitObj.useEmailForDm,
                        "notiTempltWarnUser":   'Default DM Escalation Template',
                        "notiTempltEscalation": 'Default DM Escalation Template',
                        "notiTempltReassigned": 'Default DM Notification Template',
                        "requireCompleteCm":    'F'
                    };
                }

                delete this.domain.dmType.dmTypeHistPk;
                this.saveData();
            }
        });
    }

    saveNoHist(): void {
        this.useHistory = "F";
        let params: DmTypeHistoryRequestDTO = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dmTypeService.getDmTypeHistoryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.dmType.revision = data.dmTypeHistList[0].revision + 1;
                delete this.domain.dmType.dmTypeHistPk;
                this.saveData();
            }
        });
    }

    isDMTypeModuleViewOnly(): boolean {
        if (this.domain.dmType.dmTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
            }
            if (this.domain.accessType != "E" || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    removeHeadAndBodyTagsFromHTML(memoText: string): string {
        if (memoText) {
            let htmlText = memoText;
            $log.info('Original text :' + htmlText);
            let wrapped = $("<div>" + htmlText + "</div>");
            wrapped.find("meta").remove();
            wrapped.find("title").remove();
            memoText = wrapped.html();
            $log.info('Modified text with Head and Body removed :' + memoText);
            return memoText;
        } else {
            return memoText;
        }
    }

    // setCommentTextInReqObj(dmTypeReq): void {
    //     dmTypeReq.isCommentRevised = this.domain.dmType.isCommentRevised;
    //     if (this.domain.dmType && this.domain.dmType.isCommentRevised == "T") {
    //         dmTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.dmType.commentText);
    //     }
    // }

    formateDateToFrmtDate(): void {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? dateToFrmtDate( this.domain.dmType.revisionDate ) : null;
    }

    formatDate(): void {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? frmtDateToDate( this.domain.dmType.revisionDate ) : null;
    }

    validateDispositionForce(): boolean {
        let isValidationPassed = true;
        if (this.domain.dmType.reqReviewScheduled == "T") {
            if (this.domain.dmType.dmTypeCode === '' || this.domain.dmType.dmTypeCode === null || this.domain.dmType.dmTypeCode === undefined ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_TYPE_CODE;
                this.showWarningMessage("PLEASE_ENTER_TYPE_CODE").then(() => {
                    this.doFocus("#dmTypeCode");
                });
                isValidationPassed = false;
            }
        }
        return isValidationPassed;
    }

    checkShouldPreventStateChange(transitionInfo: StateTransitionInfo): boolean {
        let shouldPreventStateChange = false;
        let leavingState = transitionInfo.leavingState;
        let goingToState = transitionInfo.goingToState;
        let allowedState = [ 'app.dmtype.dmtypeactivation', 'app.dmtype.dmtypecodeusage', 'app.dmtype.dmtypecomments', 'app.dmtype.dmtypeescalation', 'app.dmtype.dmtypeintegration', 'app.dmtype.dmtypevalidation', 'app.dmtype.dmtypevoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('app.dmtype.dmtypeuiconfig'));
        return shouldPreventStateChange;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!transitionInfo.leavingState.startsWith('app.dmtype.dmtypeuiconfig') || !this.domain.saveDataWarningModalActive) {
                        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        this.domain.saveDataWarningModalActive = true;
                        this.showWarningMessage("SAVE_DATA_WARNING").then(() => {
                            this.domain.saveDataWarningModalActive = false
                        });
                    }
                    return false;
                }
            }
            break;
        }
        return true;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}