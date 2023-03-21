'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsDomain, ExtendedSnParams } from "./snParams.domain";
import { SnParamsService } from "./snParams.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getVariMessage } from "src/sm_client/app/utils/tipUtils";
import lodash from "lodash";
import $log from 'hlog';
import { LocalizationServiceType } from "src/sm_client/app/common/localizationServiceAngular/localizationService.type";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { GtToolFamilyRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model";
import { SnParamsCommonController } from "./snParamsCommon.controller";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";

@Component({
	selector: 'sn-params',
    templateUrl: './snParams.html'
  })
export class SnParams extends SnParamsCommonController implements OnInit, OnDestroy {
    snParamsListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    snParamsListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    useHistory: boolean;

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, snParamsService: SnParamsService) {
        super("snParams", domain, tipSharedService, snParamsService);

        this.dataService = tipSharedService.dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.snParamsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_CONTAINER;
        this.snParamsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_GENERIC_NAME;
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
        this.domain.snParams = {};
        if (this.userData.menuAccessMap.GTfrmSnParams475) {
            if (this.userData.menuAccessMap.GTfrmSnParams475.accessType == "E") {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = false;
            } else if (this.userData.menuAccessMap.GTfrmSnParams475.accessType == "V") {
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
        if (!this.uiRouter.globals.current.name.includes('app.snparams.snparamsuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    getToolFamilyList() {
        let params: GtToolFamilyRequestDTO = {
            businessUnit:   this.userData.businessUnit,
            rstatus:        "A",
        };
        this.snParamsService.getToolFamilyList(params).subscribe( data => {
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
        if (!this.domain.snParams.snParamsPk) {
            if (!this.domain.snParams.gtype || this.domain.snParams.gtype.length < 2) {
                this.showWarningMessage("PLEASE_ENTER_VALID_SN_PARAMS").then(() => {
                    this.doFocus("#snParamsCode");
                });
                return;
            }
        }
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            let params: SnParamsRequestDTO = this.domain.snParams;
            params.snParamsPk = this.domain.snParams.snParamsPk ? this.domain.snParams.snParamsPk : 0;

            //set comments text
            params.commentsTextEdited = this.domain.snParams.commentsTextEdited;
            if (this.domain.snParams && this.domain.snParams.commentsTextEdited) {
                params.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.snParams.commentsText);
            }
            params.certReportTextEdited = this.domain.snParams.certReportTextEdited;
            if (this.domain.snParams && this.domain.snParams.certReportTextEdited) {
                params.certReportText = this.removeHeadAndBodyTagsFromHTML(this.domain.snParams.certReportText);
            }
            params.useHistory = this.useHistory;
            this.snParamsService.saveOrUpdateSnParams(params).subscribe(data => {
                if (data.message == "DUPLICATE_SN_PARAMS_USE_HISTORY") {
                    let warningMessage = this.vari[0].DUPLICATE_SN_PARAMS_USE_HISTORY;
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
                    if (data.snParams) {
                        this.useHistory = null;
                        this.domain.snParams = lodash.cloneDeep(data.snParams);
                        this.domain.snParams.commentsTextEdited = false;
                        this.domain.snParams.certReportTextEdited = false;
                        this.domain.snParamsOriginal = lodash.cloneDeep(this.domain.snParams);
                        if (!this.domain.snParams.isNew) {
                            this.domain.snParamsListGridData[this.domain.currentRecordIndex] = data.snParams;
                            let index = this.domain.originalGridData.findIndex(x => x.snParamsPk === this.domain.snParamsOriginal.snParamsPk);
                            this.domain.originalGridData[index] = data.snParams;
                        } else {
                            this.domain.snParamsListGridData.push(data.snParams);
                            this.domain.currentRecordIndex = this.domain.snParamsListGridData.length - 1;
                            this.domain.originalGridData = lodash.cloneDeep(this.domain.snParamsListGridData);
                        }
                        this.domain.createNewDisable = false;
                        this.domain.deleteDisable = false;
                        this.domain.saveDataDisable = true;
                        this.domain.snParams.isNew = false;
                        this.domain.dispatchEvent('SAVE_CONFIGURATION');
                    }
                }
            });
        });
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.resetSnParams();
            this.domain.localizationService.cancelChanges();
            this.useHistory = false;
            this.domain.validNotificationTemplate = true;
            this.domain.dispatchEvent('CANCEL_DATA');
            this.domain.dispatchEvent('SELECTED_ROW_CHANGED');
        });
    }

    createNewSnParams(): void {
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.uiRouter.stateService.go('app.snparams.snparamsactivation', { "focus": "snParamsCode" }, { "reload": 'app.snparams.snparamsactivation' });
    }

    deleteRecord(): void {
        if (this.domain.snParams && this.domain.snParams.snParamsPk > 0) {
            this.messageDialogBoxService.show(getVariMessage(this.vari, "DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSnParams();
                }
            });
        }
    }

    prevRecord(): void {
        if (this.domain.snParamsListGridData && this.domain.snParamsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.snParamsListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord(): void {
        if (this.domain.snParamsListGridData && this.domain.snParamsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.snParamsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.snParamsListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord(): void {
        if (this.domain.snParamsListGridData && this.domain.snParamsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.snParamsListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord(): void {
        if (this.domain.snParamsListGridData && this.domain.snParamsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.snParamsListGridData.length - 1;
            this.setRecord(this.domain.snParamsListGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: ExtendedSnParams): void {
        this.domain.setSnParams(record);
        this.isSnParamsModuleViewOnly();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev(): boolean {
        return (this.domain.snParamsListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext(): boolean {
        return (this.domain.snParamsListGridData && this.domain.saveDataDisable && !this.isLanguageEdited() && this.domain.currentRecordIndex < (this.domain.snParamsListGridData.length - 1)) ? true : false;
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
        this.domain.snParams.revisionDate = this.domain.snParams.revisionDate ? dateToFrmtDate( this.domain.snParams.revisionDate ) : null;
    }

    validateDispositionForce(): boolean {
        let isValidationPassed = true;
        if (this.domain.snParams.reqReviewScheduled == "T") {
            if (this.domain.snParams.gtype === '' || this.domain.snParams.gtype === null || this.domain.snParams.gtype === undefined ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_TYPE_CODE;
                this.showWarningMessage("PLEASE_ENTER_TYPE_CODE").then(() => {
                    this.doFocus("#snParamsCode");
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
        let allowedState = [ 'app.snparams.snparamsactivation', 'app.snparams.snparamscodeusage', 'app.snparams.snparamscomments', 'app.snparams.snparamsescalation', 'app.snparams.snparamsintegration', 'app.snparams.snparamsvalidation', 'app.snparams.snparamsvoidrevreassign' ];
        shouldPreventStateChange = (this.domain.edited || !this.domain.saveDataDisable || this.isLanguageEdited()) && (!allowedState.includes(goingToState) || leavingState.startsWith('app.snparams.snparamsuiconfig'));
        return shouldPreventStateChange;
    }
}