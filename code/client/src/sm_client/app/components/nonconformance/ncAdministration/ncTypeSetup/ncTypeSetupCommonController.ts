// LINT_TAG 36E175A8828B37D82C7DCA177746BBCB7A3A9BE40417972E2CB41EB9CED6384E
'use strict';
import { UIRouter } from '@uirouter/angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { NcTypeSetupDomain } from './ncTypeSetup.domain';
import { NcTypeSetupService } from './ncTypeSetup.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';

//Place any required functionality for ncTypeSetup state in NcTypeSetupController, not here.
export class NcTypeSetupCommonController extends BaseComponentController {
    domain: NcTypeSetupDomain;
    angularDataService: AngularDataService;
    stateInfoService: StateInfoService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, public ncTypeSetupService: NcTypeSetupService, ncTypeSetupDomain: NcTypeSetupDomain,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, uiRouter, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        // this.activate();
    }
    // activate() {
    //     super.activate();
    //     if (!this.$state || !this.$state.current.name.includes('app.nctypesetup.nctypesetupuiconfig')) {
    //         this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
    //         this.domain.localizationService.initialize(true);
    //     }
    // }

    // createLocalizationService(dataService, timeout) {
    //     this.domain.localizationService = new LocalizationService(dataService, timeout, {
    //         "labelEditEnabled":     this.isUiLabelEditEnabled(),
    //         "exceptionOccurred":    (message) => this.showWarningMessage(message),
    //         "selectingNewLanguage": () => {
    //             return this.isSelectingNewLanguageAllowed();
    //         },
    //         "onNewLangSelected": () => {
    //             this.scope.$broadcast(this.enums.UI_CONFIG_LANGUAGE_CHANGED_BROADCAST);
    //         }
    //     });
    //     return this.domain.localizationService;
    // }

    // isSelectingNewLanguageAllowed() {
    //     if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
    //         this.showWarningMessage("SAVE_DATA_WARNING");
    //         return false;
    //     }
    //     return true;
    // }

    // isUiLabelEditEnabled() {
    //     return this.userData.isWebAdmin;
    // }

    doFocus(focusId) {
        if (focusId) {
            document.getElementById(focusId).focus();
        }
    }

    isNcTypeModuleViewOnly() {
        if (this.domain.ncType.ncTypePk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E" || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    checkGoingIsTotallyNewState (event?) {
        if (!(event?.goingToState?.includes("app.nctypesetup")) || event?.goingToState?.includes("app.nctypesetup.nctypesetupnctypelist")) {
            return true;
        }
        return false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }
}
