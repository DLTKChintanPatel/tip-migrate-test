import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {ImSetupDomain} from "./imSetup.domain";
import $log from "hlog";

export class ImSetupCommonController extends BaseComponentController {
    domain: ImSetupDomain;

    constructor(name: string, supplierCommAdminDomain: ImSetupDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, supplierCommAdminDomain, tipSharedService);
        this.domain = supplierCommAdminDomain;
        this.setAccess();
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    isFieldReadOnly() {
        return this.domain.isViewOnly() || !this.domain.recordEdited ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isRecordEdited() {
        return this.domain.newRecord || this.domain.recordEdited;
    }

    checkShouldPreventStateChange(leavingState: string, goingToState: string) {
        let shouldPreventStateChange = false;
        let supplierLetterTabList = ['commLetterList', 'commHeader', 'commIntro', 'commBody',
            'commChart', 'commClosing'];
        if (supplierLetterTabList.indexOf(this.name) != -1) {
            let allowedState = ['app.imsetup.activation', 'app.imsetup.comments', 'app.imsetup.validation'];
            shouldPreventStateChange = this.isRecordEdited() && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.leavingState, transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}