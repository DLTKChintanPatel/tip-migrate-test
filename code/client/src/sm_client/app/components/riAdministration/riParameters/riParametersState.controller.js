// LINT_TAG C696F5F40EC438A04835C50F65A038FE9A204A1BBEF49A7D0906CF24D783CE4C
'use strict';
import RiParametersController from './riParameters.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import LocalizationService from "../../../common/localizationService/localizationService";

class RiParametersStateController extends RiParametersController {
    constructor(dataService, riParametersDomain, riParametersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('riParameters', riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.stateController = this;
        this.activate();
    }

    activate() {
        if (!this.$state || !this.$state.current.name.includes('app.riparameters.uiconfiguration')) {
            this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
            this.domain.localizationService.initialize(true);
        }
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex > 0) {
            this.domain.currentRevisionHistoryIndex--;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1 && this.domain.currentRevisionHistoryIndex < this.domain.currentRevisionHistoryGridResults.length - 1) {
            this.domain.currentRevisionHistoryIndex++;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = 0;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal();
            return;
        }

        if (this.domain.currentRevisionHistoryGridResults && this.domain.currentRevisionHistoryGridResults.length > 1) {
            this.domain.currentRevisionHistoryIndex = this.domain.currentRevisionHistoryGridResults.length - 1;
            this.setRecord(this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex]);
        }
    }

    setRecord(record) {
        this.domain.loadRiSetupByRevision = true;
        this.domain.currentSelectedRevision = record;
        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
        this.segmentScope.$broadcast('RI_REVISION_HISTORY_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != 0 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length - 1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && !this.isLanguageEdited() && this.domain.currentRevisionHistoryIndex != this.domain.currentRevisionHistoryGridResults.length - 1 && this.domain.currentRevisionHistoryGridResults.length;
    }

    canCreate() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && !this.isLanguageEdited();
    }

    canSave() {
        return !this.domain.isScreenReadOnly && (this.domain.recordIsEdited || this.isLanguageEdited());
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && (this.domain.recordIsEdited || this.isLanguageEdited());
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.cancelChanges();
            this.domain.localizationService.cancelChanges();
            this.domain.revisionHistoryData.splice(0, 1);
            this.domain.currentRevisionHistoryIndex = 0;
            this.domain.currentSelectedRevision = angular.copy(this.domain.riSetup);
            this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
            this.segmentScope.$broadcast('CANCEL_RI_PARAMETERS_CHANGES');
        });
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(this.domain.recordIsEdited);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (this.domain.recordIsEdited) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(suppressEvent = false) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = {
                "riSetup": this.domain.currentSelectedRevision,
            };
            if (this.domain.identificationUILayoutChanged) {
                params.screenName = this.domain.identificationScreenName;
                params.layoutObject = this.domain.identificationUILayout;
            }
            if (this.domain.commentsTextUpdated && this.domain.actualCommentsText != this.domain.currentSelectedRevision.commentsText) {
                params.commentsText = this.domain.currentSelectedRevision.commentsText;
                params.commentsChanged = true;
            }
            if (this.domain.pageHeaderTextUpdated && this.domain.actualPageHeaderText != this.domain.currentSelectedRevision.pageHeaderText) {
                params.pageHeaderText = this.domain.currentSelectedRevision.pageHeaderText;
                params.pageHeaderChanged = true;
            }
            if (this.domain.pageFooterTextUpdated && this.domain.actualPageFooterText != this.domain.currentSelectedRevision.pageFooterText) {
                params.pageFooterText = this.domain.currentSelectedRevision.pageFooterText;
                params.pageFooterChanged = true;
            }
            return this.riParametersService.createRevision(params).then(data => {
                if (data.message) {
                    let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.domain.cancelChanges();
                    return this.getRiSetup().then(() => {
                        this.domain.loadRevisionHistoryGrid();
                        this.domain.loadRevisions = false;
                        if (!suppressEvent) {
                            this.segmentScope.$broadcast('RI_SETUP_LOADED', [ true ]);
                        }
                        return true;
                    });
                }
            });
        });
    }

    createLocalizationService(dataService, timeout) {
        if (this.objectIsEmpty(this.domain.localizationService)) {
            this.domain.localizationService = new LocalizationService(dataService, timeout, {
                "labelEditEnabled":     this.isUiLabelEditEnabled(),
                "exceptionOccurred":    (message) => this.showWarningMessage(message),
                "selectingNewLanguage": () => {
                    return this.isSelectingNewLanguageAllowed();
                },
                "onNewLangSelected": () => {
                    this.scope.$broadcast(this.enums.UI_CONFIG_LANGUAGE_CHANGED_BROADCAST);
                }
            });
        }
        return this.domain.localizationService;
    }

    isSelectingNewLanguageAllowed() {
        if (this.domain.recordIsEdited || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    warningClickOk() {
        // TODO:
    }
}

export default RiParametersStateController;