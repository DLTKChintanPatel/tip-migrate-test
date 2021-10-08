// LINT_TAG 191B97157A4A1FA556F6B0D2B0FD487BC3DCEF2A3C19E30CF506461C1BCD1101
'use strict';

import ApqTypeController from './apqType.controller';
import LocalizationService from "../../../../../common/localizationService/localizationService";

class ApqTypeStateController extends ApqTypeController {
    constructor(dataService, apqTypeDomain, apqTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("apqType", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.timeout = $timeout;
        this.activate();
    }

    activate() {
        super.activate();
        this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
        this.domain.localizationService.initialize(true);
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
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }
}

export default ApqTypeStateController;
