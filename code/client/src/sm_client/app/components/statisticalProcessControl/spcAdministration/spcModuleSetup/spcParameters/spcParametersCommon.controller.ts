import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {
    TabInfo
} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {SpcParametersDomain} from "./spcParameters.domain";
// TODO: Fix hlog import - import $log from "hlog";

export class SpcParametersCommonController extends BaseComponentController {
    domain: SpcParametersDomain;

    constructor(name: string, spcParametersDomain: SpcParametersDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, spcParametersDomain, tipSharedService);
        this.domain = spcParametersDomain;
        this.setAccess();
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('SPC_PARAMETERS_RECORD_CHANGED');
    }

    checkShouldPreventStateChange(leavingState: string, goingToState: string) {
        let shouldPreventStateChange = false;
        let tabList = ['spcParametersRevisionHistory', 'spcParametersGeneral', 'spcParametersControl',
            'spcParametersComments'];
        if (tabList.indexOf(this.name) != -1) {
            let allowedState = ['app.statisticalprocesscontrol.spcparameters.spcparametersgeneral',
                'app.statisticalprocesscontrol.spcparameters.spcparameterscontrol',
                'app.statisticalprocesscontrol.spcparameters.spcparameterscomments'];
            shouldPreventStateChange = this.isRecordEdited() && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
