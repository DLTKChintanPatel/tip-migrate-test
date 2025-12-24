import { Router } from '@angular/router';
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChTypeDomain } from "./chType.domain";
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export class ChTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(name: string, public domain: ChTypeDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }

    dataModified(): void {
        this.domain.recordEdited = true;
    }

    setAccess(): void {
        if (this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            if (!this.domain.showHistory) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
    }

    navToActivationTab(): Promise<boolean> {
        return this.navigate(['/app/chtype/chactivation']);
    }

    activate(): void {
        super.activate();
        // logic changed to make chTypeList work // this will go to common.controller
        // if (this.tipSharedService.stateInfoService.getCurrentState().includes('app.chtype.chtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        // }
    }

    createLocalizationService(): LocalizationService {
        let localizationService: LocalizationService = new LocalizationService(this.tipSharedService, {
            "labelEditEnabled": this.isUiLabelEditEnabled(),
            "exceptionOccurred": (message: string) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED_BROADCAST');
            }
        });
        return localizationService;
    }

    isSelectingNewLanguageAllowed(): boolean {
        if (this.domain.recordEdited || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled(): any {
        return this.userData.isWebAdmin;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg: string): Promise<any> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }

    checkShouldPreventStateChange(transitionInfo: StateTransitionInfo): boolean {
        let shouldPreventStateChange: boolean = false;
        let goingToState: string = transitionInfo.goingToState;
        let relationTabList = ['chTypeRelApprovalGroup', 'chTypeRelCaType', 'chTypeRelCauseCode', 'chTypeRelComplaintCode', 'chTypeRelProcessReportType',
            'chTypeRelProductGroup', 'chTypeRelProductSubGroup', 'chTypeRelProgramCode', 'chTypeRelSourceCode'];
        let chTypeTabListWithoutListAndUiConfigTab = ['chActivation', 'chForceCodeUsage', 'chGeneralCodeUsage', 'chDefaults',
            'chTypeEscalation', 'chIntegration', 'chTypeComments', 'chVoidRevisionReassignment'];
        let allowedState = ['/app/chtype/chactivation', '/app/chtype/chcodeusage/chforcecodeusage',
            '/app/chtype/chcodeusage/chgeneralcodeusage', '/app/chtype/chdefaults', '/app/chtype/chtypeescalation',
            '/app/chtype/chintegration', '/app/chtype/chtypecomments', '/app/chtype/chvoidrevisionreassignment'];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (chTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.domain.recordEdited && (!goingToState.startsWith('/app/chtype/chtypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                {
                    super.cleanup();
                    let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                    if (shouldPreventStateChange) {
                        // event.preventDefault();
                        // TODO: -> raihan : discussion with mahbub vai
                        if (!this.domain.saveDataWarningModalActive) {
                            this.domain.saveDataWarningModalActive = true;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK)
                                .then(() => this.domain.saveDataWarningModalActive = false);
                        }
                        doLogout = false;
                    }
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                doLogout = false;
                break;
            default: {
                break;
            }
        }
        return doLogout;
    }
}