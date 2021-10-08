// LINT_TAG 2FE011607063A80125E3D7356DD809E025206ED1E2BF2520746AB814B142918B
'use strict';

import RskTypeController from './rskType.controller';
import LocalizationService from "../../../../../common/localizationService/localizationService";

class RskTypeStateController extends RskTypeController {
    constructor(dataService, rskTypeDomain, rskTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("rskType", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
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

export default RskTypeStateController;