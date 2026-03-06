import { Router, RouterModule } from '@angular/router';
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtTypeCommonController } from "./gtTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtTypeDomain, ExtendedGtType } from "./gtType.domain";
import { GtTypeService } from "./gtType.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { LocalizationServiceType } from "src/sm_client/app/common/localizationService/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { StateTransitionInfo } from "../../baseComponent.controller";
import { GtToolFamilyRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model";
import { GtTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
	selector: 'gt-type',
    templateUrl: './gtType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class GtType extends GtTypeCommonController implements OnInit, OnDestroy {
    gtTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gtTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    useHistory: boolean;

    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, gtTypeService: GtTypeService, router: Router) {
        super("gtType", domain, tipSharedService, gtTypeService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.gtTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_CONTAINER;
        this.gtTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_GENERIC_NAME;
        this.domain.allAttachmentBarComponent = [];
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = domain;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.gtType = {};
        if (this.userData.menuAccessMap.GTfrmGtType475) {
            if (this.userData.menuAccessMap.GTfrmGtType475.accessType == "E") {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.GTfrmGtType475.accessType == "V") {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
            }
        }
        if (!this.domain.toolFamilyList || this.domain.toolFamilyList.length == 0) {
            this.getToolFamilyList();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('/app/gttype/gttypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    getToolFamilyList() {
        let params: GtToolFamilyRequestDTO = {
            businessUnit:   this.userData.businessUnit,
            rstatus:        "A",
        };
        this.gtTypeService.getToolFamilyList(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("getToolFamilyList result: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.toolFamilyList = data.toolFamilyList;
            }
        });
    }

    createLocalizationService(): LocalizationService {
        let options: LocalizationServiceType = {
            labelEditEnabled:     this.isUiLabelEditEnabled(),
            exceptionOccurred:    (message: string) => this.showWarningMessage(message),
            selectingNewLanguage: () => {
                return this.isSelectingNewLanguageAllowed();
            },
            onNewLangSelected: () => {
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
        this.formateDateToFrmtDate();
        if(!this.isGtTypeValidForSave()) {
            return;
        }        

        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            let params: GtTypeRequestDTO = this.domain.gtType;
            params.gtTypePk = this.domain.gtType.gtTypePk ? this.domain.gtType.gtTypePk : 0;

            //set comments text
            params.commentsTextEdited = this.domain.gtType.commentsTextEdited;
            if (this.domain.gtType && this.domain.gtType.commentsTextEdited) {
                params.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.commentsText);
            }
            params.certReportTextEdited = this.domain.gtType.certReportTextEdited;
            if (this.domain.gtType && this.domain.gtType.certReportTextEdited) {
                params.certReportText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.certReportText);
            }
            params.useHistory = this.useHistory;
            this.gtTypeService.saveOrUpdateGtType(params).subscribe(data => {
                if (data.message) {
                    this.handleGtTypeSaveValidationWarnings(data.message);
                }  else {
                    if (data.gtType) {
                        this.useHistory = null;
                        const isNewGtType = this.domain.gtType.isNew;
                        this.domain.gtType = lodash.cloneDeep(data.gtType);
                        this.domain.gtType.commentsTextEdited = false;
                        this.domain.gtType.certReportTextEdited = false;
                        this.domain.gtTypeOriginal = lodash.cloneDeep(this.domain.gtType);
                        if (!isNewGtType) {
                            this.domain.gtTypeListGridData[this.domain.currentRecordIndex] = data.gtType;
                            let index = this.domain.originalGridData.findIndex(x => x.gtTypePk === this.domain.gtTypeOriginal.gtTypePk);
                            this.domain.originalGridData[index] = data.gtType;
                        } else {
                            this.domain.gtTypeListGridData.push(data.gtType);
                            this.domain.currentRecordIndex = this.domain.gtTypeListGridData.length - 1;
                            this.domain.originalGridData = lodash.cloneDeep(this.domain.gtTypeListGridData);
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.gtType.isNew = false;
                        this.updateDmWhereUsedList();
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    isGtTypeValidForSave(): boolean {
        let isValid = true;

        if (!this.domain.gtType.gtTypePk && (!this.domain.gtType.gtype || this.domain.gtType.gtype.length < 2)) {
            this.showWarningMessage("PLEASE_ENTER_VALID_GT_TYPE").then(() => {
                this.doFocus("#gtTypeCode");
            });                
            isValid = false;
        }

        return isValid;
    }

    handleGtTypeSaveValidationWarnings(messageKey: string): void {
        if (messageKey == "DUPLICATE_GT_TYPE_USE_HISTORY") {
            this.showYesNoWarningMessage(messageKey, (response) => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.useHistory = true;
                    this.saveData();
                } else {
                    this.useHistory = false;
                    this.saveData();
                }
            });
        } else {
            this.showWarningMessage(messageKey);
        }
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.resetGTType();
            this.domain.localizationService.cancelChanges();
            this.useHistory = null;
            this.domain.validNotificationTemplate = true;
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.dispatchEvent('SELECTED_ROW_CHANGED');
        });
    }

    isCreateNewDisable(){
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.createNewDisable || this.domain.accessType!='E';
    }

    createNewGTType(): void {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.navigate(['/app/gttype/gttypeactivation'], { "focus": "gtTypeCode" });
    }

    isDeleteDisable(): boolean {
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.deleteDisable || this.domain.gtTypeListGridData.length == 0 || this.domain.screenIsViewOnly || !this.domain.gtType || !(this.domain.gtType.gtTypePk >0);
    }

    deleteRecord(): void {
        if (this.domain.gtType && this.domain.gtType.gtTypePk > 0) {
            this.messageDialogBoxService.show(getVariMessage(this.lang(), "DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteGTType();
                }
            });
        }
    }

    prevRecord(): void {
        if (this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gtTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord(): void {
        if (this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.gtTypeListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gtTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord(): void {
        if (this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gtTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord(): void {
        if (this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.gtTypeListGridData.length - 1;
            this.setRecord(this.domain.gtTypeListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: ExtendedGtType): void {
        this.domain.setGTType(record);
        this.isGTTypeModuleViewOnly();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev(): boolean {
        return (this.domain.gtTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.gtTypeListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex < (this.domain.gtTypeListGridData.length - 1)) ? true : false;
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
        this.domain.gtType.revisionDate = this.domain.gtType.revisionDate ? dateToFrmtDate( this.domain.gtType.revisionDate ) : null;
    }

    validateDispositionForce(): boolean {
        let isValidationPassed = true;
        if (this.domain.gtType.reqReviewScheduled == "T") {
            if (this.domain.gtType.gtype === '' || this.domain.gtType.gtype === null || this.domain.gtType.gtype === undefined ) {
                this.warningMessage = this.lang().PLEASE_ENTER_TYPE_CODE;
                this.showWarningMessage("PLEASE_ENTER_TYPE_CODE").then(() => {
                    this.doFocus("#gtTypeCode");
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
        let allowedState = [ '/app/gttype/gttypeactivation', '/app/gttype/gttypecodeusage', '/app/gttype/gttypecomments', '/app/gttype/gttypeescalation', '/app/gttype/gttypeintegration', '/app/gttype/gttypevalidation', '/app/gttype/gttypevoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('/app/gttype/gttypeuiconfig'));
        return shouldPreventStateChange;
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBarComponent.forEach((att, index) => {
            const currentSettings = att.settings();
            this.domain.allAttachmentSettings[index] = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.gtType.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.gtType.gtype, null,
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
}// Missing CommonModule export
