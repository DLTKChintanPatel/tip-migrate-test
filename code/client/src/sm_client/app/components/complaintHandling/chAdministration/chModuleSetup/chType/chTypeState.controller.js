// LINT_TAG 4D35FB8715AC800C191DD3B98824EF92EEAF20CCDDF34A5A1DB2594C7BB4018
'use strict';
import ChTypeController from './chType.controller';
import LocalizationService from "../../../../../common/localizationService/localizationService";

class ChTypeStateController extends ChTypeController {
    constructor(dataService, chTypeDomain, chTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chType', chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }

    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.chtype.chtypeuiconfig')) {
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
        if (this.domain.recordEdited || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }
}

export default ChTypeStateController;
