// LINT_TAG 21EF046F085BCC636479FC1AAD91DEED193486435EFF8CD3114FA39AEEC91D8F
'use strict';
import $log from 'hlog';
import SnParamsController from './snParams.controller';
import LocalizationService from "../../../../common/localizationService/localizationService";

class SnParamsStateController extends SnParamsController {
    constructor(dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('viewDpmResults', dataService, snparamsdomain, snparamsservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.activate();
    }

    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.snparams.snparamsuiconfig')) {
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

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }
}

export default SnParamsStateController;
