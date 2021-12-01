// LINT_TAG 4F96D842BA241F065AE3EE591508C16FC97E85A9930D5EBA95CB95ADE803D32
'use strict';
import $log from 'hlog';
import IpTypeParamsController from './ipTypeParams.controller';
import LocalizationService from "../../../common/localizationService/localizationService";

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here.
class IpTypeParamsStateController extends IpTypeParamsController {
    constructor(dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('iptypeparams', dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }
    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.iptypeparams.iptypeparamsuiconfig')) {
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

export default IpTypeParamsStateController;