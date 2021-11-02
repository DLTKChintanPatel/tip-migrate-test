// LINT_TAG 9DD79BFC7DA3B18F1107BF62026F9C5EAAD455F73F7EA249C632AA553202100F
'use strict';
import AmTypeController from './amType.controller';
import LocalizationService from "../../../common/localizationService/localizationService";

class AmTypeStateController extends AmTypeController {
    constructor(dataService, amTypeDomain, amTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amType', amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }

    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.amtype.amtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
            this.domain.localizationService.initialize(true);
        }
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

export default AmTypeStateController;
