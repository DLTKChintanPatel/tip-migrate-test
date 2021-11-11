// LINT_TAG 5B0EDB9CBC36902A19ED69F6E238EA6C0C49F70A796542F5F95D2E02FD09ADD9
'use strict';
import $log from 'hlog';
import AcSecurityGroupController from './acSecurityGroup.controller';
import LocalizationService from "../../../../../common/localizationService/localizationService";

class AcSecurityGroupStateController extends AcSecurityGroupController {
    constructor(dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('acSecurityGroupController', dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.activate();
    }
    activate() {
        super.activate();
        if (!this.$state || !this.$state.current.name.includes('app.accesscontrol.acsecuritygroup.itemmasteruiconfig')) {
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

export default AcSecurityGroupStateController;