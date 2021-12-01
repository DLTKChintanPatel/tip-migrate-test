// LINT_TAG 7A61431CD83980DA332C11AF28B7F8F3765B7750766CBF0346277BD5C021766E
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
        if (!this.$state || !this.$state.current.name.includes('app.rsktype.rsktypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(dataService, timeout) {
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