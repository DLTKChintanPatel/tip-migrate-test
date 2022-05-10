// LINT_TAG 36E175A8828B37D82C7DCA177746BBCB7A3A9BE40417972E2CB41EB9CED6384E
'use strict';
import $log from 'hlog';
import NcTypeSetupController from './ncTypeSetup.controller';
import LocalizationService from "../../../../common/localizationService/localizationService";

//Place any required functionality for ncTypeSetup state in NcTypeSetupController, not here.
class NcTypeSetupStateController extends NcTypeSetupController {
    constructor(dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('nctypesetup', dataService, nctypesetupdomain, nctypesetupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }
    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.nctypesetup.nctypesetupuiconfig')) {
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

export default NcTypeSetupStateController;