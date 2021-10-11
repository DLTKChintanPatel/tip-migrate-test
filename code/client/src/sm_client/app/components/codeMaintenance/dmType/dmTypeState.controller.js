// LINT_TAG 8AAA89000267BA1561CCD94B43BD24E1469103ADE0EBA64EB3A191267FC7984A
'use strict';
import $log from 'hlog';
import DMTypeController from './dmtype.controller';
import LocalizationService from "../../../common/localizationService/localizationService";

//Place any required functionality for dmtype state in DMTypeController, not here.
class DMTypeStateController extends DMTypeController {
    constructor(dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmtype', dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }
    activate() {
        if (!this.$state || !this.$state.current.name.includes('app.dmtype.dmtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
            this.domain.localizationService.initialize(true);
        }
        super.activate();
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

export default DMTypeStateController;