// LINT_TAG A4C0403AEC8FF57ED9916C443EF9E5FD109329D1D14F825212F2C700F2D05979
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
        this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
        this.domain.localizationService.initialize();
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
        if (this.domain.recordIsEdited || this.isLanguageEdited()) {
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