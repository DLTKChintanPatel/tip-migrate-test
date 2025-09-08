import { Router } from '@angular/router';
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChTypeDomain } from "./chType.domain";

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

    navToActivationTab(): void {
        this.router.navigate(['/app/chtype/chactivation']);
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
}