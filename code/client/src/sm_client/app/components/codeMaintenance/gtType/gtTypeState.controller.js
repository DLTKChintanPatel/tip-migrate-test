// LINT_TAG F625B4EB6A96D2429A415CD099832C1823EC395A300B113442DE216675AA1BF7
'use strict';
import $log from 'hlog';
import GTTypeController from './gttype.controller';
import LocalizationService from '../../../common/localizationService/localizationService';

//Place any required functionality for gttype state in GTTypeController, not here.
class GTTypeStateController extends GTTypeController {
    constructor(dataService, gttypedomain, gttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gttype', dataService, gttypedomain, gttypeservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }
    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.gttype.gttypeuiconfig')) {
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

export default GTTypeStateController;