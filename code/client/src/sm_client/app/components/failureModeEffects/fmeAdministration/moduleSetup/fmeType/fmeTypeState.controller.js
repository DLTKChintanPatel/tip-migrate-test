// LINT_TAG 79554C451B16F32C0192CFD3A11BB17D958E24E8CF155BED86CDA165918353F6
'use strict';

import FmeTypeController from './fmeType.controller';
import LocalizationService from "../../../../../common/localizationService/localizationService";

class FmeTypeStateController extends FmeTypeController {
    constructor(dataService, fmeTypeDomain, fmeTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("fmeType", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.timeout = $timeout;
        this.activate();
    }

    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.fmetype.fmetypeuiconfig')) {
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

export default FmeTypeStateController;
