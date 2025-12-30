import { Router, RouterModule } from '@angular/router';
'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DmTypeCommonController } from "./dmTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmTypeDomain, ExtendedDmType } from "./dmType.domain";
import { DmTypeService } from "./dmType.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getAdditionalDmWhereUsedData, getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { DmTypeHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeHistoryRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { DmTypePageHeaderRequestDTO } from "src/sm_client/app/common/dataservice/domain/dmTypePageHeaderRequestDTO.model";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationService/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { DmTypeHist } from "src/sm_client/app/common/dataservice/domain/dmTypeHist.model";
import { DmTypeExt } from "src/sm_client/app/common/dataservice/domain/dmTypeExt.model";
import { DmTypeExtHist } from "src/sm_client/app/common/dataservice/domain/dmTypeExtHist.model";
import { isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
@Component({
	selector: 'dm-type',
    templateUrl: './dmType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class DmType extends DmTypeCommonController implements OnInit, OnDestroy {
    dmTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    useHistory: string = "";
    newDMType: boolean = false;

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, dmTypeService: DmTypeService, router: Router) {
        super("dmType", domain, tipSharedService, dmTypeService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.dmTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.newDMType = false;
        this.domain.allAttachmentBarComponent = [];
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = domain;

    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.dmType = {};
        this.domain.isUIConfigLabelEditable = false;
        if (this.userData.menuAccessMap.DMfrmDmType651) {
            if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "E") {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = false;
                this.domain.isUIConfigLabelEditable = true;
            } else if (this.userData.menuAccessMap.DMfrmDmType651.accessType == "V") {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.isUIConfigLabelEditable = false;
            }
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('/app/dmtype/dmtypeuiconfig')) {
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
        this.validateDmType().then(canSave => {
            if (canSave) {
                this.formateDateToFrmtDate();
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
                            this.messageDialogBoxService.show(getVariMessage(this.lang(), "DUPLICATE_DMTYPE_CODE_IN_HIST"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
                                this.updateDmWhereUsedList();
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
                                    this.domain.originalGridData = lodash.cloneDeep(this.domain.dmTypeListGridData);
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
        });
    }

    validateDmType(): Promise<boolean> {
        if (!this.domain.dmType.dmTypePk) {
            if (!this.domain.dmType.dmTypeCode || this.domain.dmType.dmTypeCode.length < 2) {
                this.warningMessage = this.lang().PLEASE_ENTER_VALID_DM_TYPE;
                this.showWarningMessage("PLEASE_ENTER_VALID_DM_TYPE").then(() => {
                    this.doFocus("#dmTypeCode");
                });
                return Promise.resolve(true);
            } else if (!this.validateDispositionForce()) {
                return Promise.resolve(false);
            }
        }
        if (!this.domain.validNotificationTemplate) {
            this.showWarningMessage("INVALID_NOTIFICATION_TEMPLATE");
            return Promise.resolve(false);
        }
        if (this.domain.autoAssignDocOwnerChanged) {
            return this.validateAutoAssignOwner();
        } else {
            return Promise.resolve(true);
        }
    }

    async validateAutoAssignOwner(): Promise<boolean> {
        if (!isNullOrEmptyZeroAsNotNull(this.domain.dmType.autoAssignDocOwner)) {
            if (!this.isSingleCase(this.domain.dmType.autoAssignDocOwner)) {
                this.showInvalidOwnerWarningAndFocus();
                return false;
            }
            let params: NcBaseDTO = {
                "loginId": this.domain.dmType.autoAssignDocOwner,
            };
            let data = await firstValueFrom(this.angularDataService.validateAssignToData(params, true));
            if (data?.message) {
                this.showInvalidOwnerWarningAndFocus();
                return false;
            } else {
                this.domain.autoAssignDocOwnerChanged = false;
                return true;
            }
        } else {
            return true;
        }
    }

    isSingleCase(value: string): boolean {
        return value == value.toUpperCase() || value == value.toLowerCase();
    }

    showInvalidOwnerWarningAndFocus(): void {
        let message: string = this.getVariMessage("ENTER_VALID_VARIABLE");
        message = message.replace("%1%", this.getVariMessage("AUTO_FILL_OWNER"));
        this.showWarningMessage(message).then(() => {
            if (!this.navigationService.getCurrentState().name.includes('/app/dmtype/dmtypeactivation')) {
                this.navigate(['/app/dmtype/dmtypeactivation']).then(() => {
                    setTimeout(() => {
                        $("#autoAssignDocOwner").trigger("focus");
                    }, 0);
                });
            } else {
                setTimeout(() => {
                    $("#autoAssignDocOwner").trigger("focus");
                }, 0);
            }
        });
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.resetDMType();
            this.domain.localizationService?.cancelChanges();
            this.useHistory = "";
            this.domain.validNotificationTemplate = true;
            this.domain.autoAssignDocOwnerChanged = false;
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.dispatchEvent('RECORD_CHANGED');
        });
    }

    isCreateNewDisabled(){
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.createNewDisable || this.domain.screenIsViewOnly;
    }

    createNewDMType(): void {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.navigate(['/app/dmtype/dmtypeactivation'], { "focus": "dmTypeCode" });
    }

    isDeleteDisabled(): boolean {
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.deleteDisable || this.domain.dmTypeListGridData.length == 0 || this.domain.screenIsViewOnly || !this.domain.dmType || !(this.domain.dmType.dmTypePk >0);
    }

    deleteRecord(): void {
        if (this.domain.dmType && this.domain.dmType.dmTypePk > 0) {
            this.messageDialogBoxService.show(getVariMessage(this.lang(), "DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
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

    setRecord(record: ExtendedDmType): void {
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
                    let tempDmTypeExt: DmTypeExtHist = data.dmTypeExtHistList[0];
                    delete tempDmTypeExt.dmTypeHistPk;
                    this.domain.dmType.dmTypeExt = tempDmTypeExt as DmTypeExt;
                } else {
                    this.domain.dmType.dmTypeExt = {
                        "useEmailForDm":        this.userData.businessUnitObj.useEmailForDm,
                        "notiTempltWarnUser":   'Default DM Escalation Template',
                        "notiTempltEscalation": 'Default DM Escalation Template',
                        "notiTempltReassigned": 'Default DM Notification Template',
                        "requireCompleteCm":    'F'
                    };
                }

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
                this.saveData();
            }
        });
    }

    removeHeadAndBodyTagsFromHTML(memoText: string): string {
        if (memoText) {
            let htmlText = memoText;
            // TODO: Fix hlog usage - $log.info('Original text :' + htmlText);
            let wrapped = $("<div>" + htmlText + "</div>");
            wrapped.find("meta").remove();
            wrapped.find("title").remove();
            memoText = wrapped.html();
            // TODO: Fix hlog usage - $log.info('Modified text with Head and Body removed :' + memoText);
            return memoText;
        } else {
            return memoText;
        }
    }

    formateDateToFrmtDate(): void {
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? dateToFrmtDate( this.domain.dmType.revisionDate ) : null;
    }

    validateDispositionForce(): boolean {
        let isValidationPassed = true;
        if (this.domain.dmType.reqReviewScheduled == "T") {
            if (this.domain.dmType.dmTypeCode === '' || this.domain.dmType.dmTypeCode === null || this.domain.dmType.dmTypeCode === undefined ) {
                this.warningMessage = this.lang().PLEASE_ENTER_TYPE_CODE;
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
        let allowedState = [ '/app/dmtype/dmtypeactivation', '/app/dmtype/dmtypecodeusage', '/app/dmtype/dmtypecomments', '/app/dmtype/dmtypeescalation', '/app/dmtype/dmtypeintegration', '/app/dmtype/dmtypevalidation', '/app/dmtype/dmtypevoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('/app/dmtype/dmtypeuiconfig'));
        return shouldPreventStateChange;
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBarComponent.forEach((att, index) => {
            const currentSettings = att.settings();
            this.domain.allAttachmentSettings[index] = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.dmType.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.dmType.dmTypeCode, null,
                    null, "Type Comments", null)
            };
        });

        // Use new method with settings directly (avoids timing issues)
        if (this.domain.allAttachmentBarComponent.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentSettings,
                this.domain.allAttachmentBarComponent[0].attachmentService,
                this.domain.allAttachmentBarComponent[0].lang()
            );
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!transitionInfo.leavingState.startsWith('/app/dmtype/dmtypeuiconfig') || !this.domain.saveDataWarningModalActive) {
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
        return this.domain.localizationService && this.domain.localizationService.edited;
    }
}// Missing CommonModule export
