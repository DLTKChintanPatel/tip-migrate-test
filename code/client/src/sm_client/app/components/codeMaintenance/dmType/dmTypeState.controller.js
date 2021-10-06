// LINT_TAG 693D3B7BD1524F8A13787A37C2D58C7CAB4F8E943671A8976DA77B25F1C94A90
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