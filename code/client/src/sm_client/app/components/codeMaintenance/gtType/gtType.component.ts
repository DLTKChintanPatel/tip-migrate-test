'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { GtTypeCommonController } from "./gtTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtTypeDomain, ExtendedGtType } from "./gtType.domain";
import { GtTypeService } from "./gtType.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
import $log from 'hlog';
import { LocalizationServiceType } from "src/sm_client/app/common/localizationServiceAngular/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { GtToolFamilyRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model";
import { GtTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model";

@Component({
	selector: 'gt-type',
    templateUrl: './gtType.html'
  })
export class GtType extends GtTypeCommonController implements OnInit, OnDestroy {
    gtTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gtTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    useHistory: boolean;
    newGTType: boolean = false;

    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, gtTypeService: GtTypeService) {
        super("gtType", domain, tipSharedService, gtTypeService);

        this.dataService = tipSharedService.dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.gtTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_CONTAINER;
        this.gtTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_GENERIC_NAME;
        this.newGTType = false;
        this.domain.allAttachmentBarComponent = [];
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = domain;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        if (!this.vari) {
            this.initLanguage();
        }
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
        if (!this.uiRouter.globals.current.name.includes('app.gttype.gttypeuiconfig')) {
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
            $log.info("getToolFamilyList result: ", data);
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
        if (!this.domain.gtType.gtTypePk) {
            if (!this.domain.gtType.gtTypeCode || this.domain.gtType.gtTypeCode.length < 2) {
                this.showWarningMessage("PLEASE_ENTER_VALID_GT_TYPE").then(() => {
                    this.doFocus("#gtTypeCode");
                });
                return;
            }
        }
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            let params: GtTypeRequestDTO = this.domain.gtType;
            params.gtTypePk = this.domain.gtType.gtTypePk ? this.domain.gtType.gtTypePk : 0;

            //set comments text
            params.commentsTextEdited = this.domain.gtType.commentsTextEdited;
            if (this.domain.gtType && this.domain.gtType.commentsTextEdited) {
                params.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.commentText);
            }
            params.certReportTextEdited = this.domain.gtType.certReportTextEdited;
            if (this.domain.gtType && this.domain.gtType.certReportTextEdited) {
                params.certReportText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.certReportText);
            }
            params.useHistory = this.useHistory;
            params.isNew = this.newGTType;
            this.gtTypeService.saveOrUpdateGtType(params).subscribe(data => {
                if (data.message == "DUPLICATE_GT_TYPE_USE_HISTORY") {
                    let warningMessage = this.vari[0].DUPLICATE_GT_TYPE_USE_HISTORY;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.useHistory = true;
                                this.saveData();
                            } else {
                                this.useHistory = false;
                                this.saveData();
                            }
                        });
                } else if (data.message) {
                    let warningMessage =this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.gtType) {
                        this.useHistory = null;
                        this.domain.gtType = lodash.cloneDeep(data.gtType);
                        this.domain.gtType.commentsTextEdited = false;
                        this.domain.gtType.certReportTextEdited = false;
                        this.domain.gtTypeOriginal = lodash.cloneDeep(this.domain.gtType);
                        if (!this.newGTType) {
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
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.resetGTType();
            this.domain.localizationService.cancelChanges();
            this.useHistory = false;
            this.domain.validNotificationTemplate = true;
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.dispatchEvent('SELECTED_ROW_CHANGED');
        });
    }

    createNewGTType(): void {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.uiRouter.stateService.go('app.gttype.gttypeactivation', { "focus": "gtTypeCode" }, { "reload": 'app.gttype.gttypeactivation' });
    }

    deleteRecord(): void {
        if (this.domain.gtType && this.domain.gtType.gtTypePk > 0) {
            this.messageDialogBoxService.show(getVariMessage(this.vari, "DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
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

    formateDateToFrmtDate(): void {
        this.domain.gtType.revisionDate = this.domain.gtType.revisionDate ? dateToFrmtDate( this.domain.gtType.revisionDate ) : null;
    }

    validateDispositionForce(): boolean {
        let isValidationPassed = true;
        if (this.domain.gtType.reqReviewScheduled == "T") {
            if (this.domain.gtType.gtTypeCode === '' || this.domain.gtType.gtTypeCode === null || this.domain.gtType.gtTypeCode === undefined ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_TYPE_CODE;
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
        let allowedState = [ 'app.gttype.gttypeactivation', 'app.gttype.gttypecodeusage', 'app.gttype.gttypecomments', 'app.gttype.gttypeescalation', 'app.gttype.gttypeintegration', 'app.gttype.gttypevalidation', 'app.gttype.gttypevoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('app.gttype.gttypeuiconfig'));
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
                    if (!transitionInfo.leavingState.startsWith('app.gttype.gttypeuiconfig') || !this.domain.saveDataWarningModalActive) {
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
}