// LINT_TAG 36E175A8828B37D82C7DCA177746BBCB7A3A9BE40417972E2CB41EB9CED6384E
'use strict';
import lodash from 'lodash';
import $log from 'hlog';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { IpTypeParamsDomain } from './ipTypeParams.domain';
import { IpTypeParamsService } from './ipTypeParams.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LocalizationService } from 'src/sm_client/app/common/localizationServiceAngular/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationServiceAngular/localizationService.type';

//Place any required functionality for ipTypeParams state in IpTypeParamsController, not here.
export class IpTypeParamsCommonController extends BaseComponentController {
    domain: IpTypeParamsDomain;
    angularDataService: AngularDataService;
    stateInfoService: StateInfoService;
    messageDialogBoxService: MessageDialogBoxService;
    hasSavedAttachmentBars: boolean;

    constructor(name: string, public ipTypeParamsService: IpTypeParamsService, ipTypeParamsDomain: IpTypeParamsDomain, 
        tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, ipTypeParamsDomain, tipSharedService);
        this.domain = ipTypeParamsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.activate();
    }

    doFocus(focusId) {
        if (focusId) {
            document.getElementById(focusId).focus();
        }
    }

    dataModified() {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    activate() {
        super.activate();
        if (!this.uiRouter.globals.current.name.includes('app.iptypeparams.iptypeparamsuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.dataService);
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(dataService) {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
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

    isLanguageEdited() {
        return this.domain.localizationService?.edited;
    }

    showWarningMessage(message: string) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.resetFlags();
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        this.domain.dispatchEvent('RECORD_CHANGED_CHILD');
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.isReactivating  = false;
        this.domain.deleteDisable  = false;
        this.domain.currentRecordReportMemoFetched = false;
        this.domain.currentRecordCommentMemoFetched = false;
        this.domain.useHistory = null;
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
    }

    cleanupHandlerEvent ( eventType, transitionInfo? ) {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    return false;
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParmas;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                        return false;
                    } else {
                        this.hasSavedAttachmentBars = false;
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    checkShouldPreventStateChange(transitionInfo) {
        let goingToState = transitionInfo.goingToState;
        let shouldPreventStateChange = this.domain.dataChanged || this.isLanguageEdited();
        shouldPreventStateChange = shouldPreventStateChange 
                    && (!goingToState.startsWith('app.iptypeparams.iptypeparamsuiconfig')
                    && !goingToState.includes("iptypeparams"))
        return shouldPreventStateChange;
    }
}

