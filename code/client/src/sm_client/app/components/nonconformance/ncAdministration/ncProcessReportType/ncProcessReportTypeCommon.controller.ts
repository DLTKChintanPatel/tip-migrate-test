import BaseComponentController from "../../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {NcProcessReportTypeDomain} from "./ncProcessReportType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

export class NcProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(name, angularDataService: AngularDataService, ncProcessReportTypeDomain: NcProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, ncProcessReportTypeDomain, tipSharedService);

        this.domain = ncProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    setAccess() {
        this.validateUnAuthorizedAccess("NCfrmNcProcessRptSetup372", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.NCfrmNcProcessRptSetup372 && this.userData.menuAccessMap.NCfrmNcProcessRptSetup372.accessType == "E");
    }

    isFieldReadOnly() {
        return this.domain.viewOnly || (!this.domain.newRecord && this.domain?.currentSelectedRecord?.businessUnit != this.userData.businessUnit);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.record = lodash.cloneDeep(record);
        if(isObjectNullOrEmpty(this.domain.record)) {
            this.domain.record = this.domain.getNewRecord(this.userData.businessUnit);
            this.domain.record.businessUnit = "";
        }
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    navToListTab() {
        this.navigationService.goToState('app.ncprocessreporttype.ncprocessreporttypelist');
    }

    navToGeneralTab() {
        this.navigationService.goToState('app.ncprocessreporttype.ncprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.navigationService.goToState('app.ncprocessreporttype.ncprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.navigationService.goToState('app.ncprocessreporttype.ncprocessreporttypebodyandclosing');
    }

    loadNcProcessReportTypeMemoText(memoType, mtsn) {
        let ncProcessReportTypeIntroRequestDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.record.businessUnit
        };
        if (ncProcessReportTypeIntroRequestDto.mtsn != null && ncProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.tipSharedService.angularDataService.getMemoText( ncProcessReportTypeIntroRequestDto ).
                pipe(map(response => response.body))
                .subscribe( data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateMemo(memoType, data.memoHtml);
                }
            });
        } else {
            this.updateMemo(memoType, '');
        }
    }

    updateMemo(memoType, memoText) {
        switch (memoType) {
            case "introductionMemoText":
                this.domain.record.introductionEdited = false;
                this.domain.record.introductionMemoText = memoText;
                break;
            case "headerText":
                this.domain.record.headerEdited = false;
                this.domain.record.reportMemoText = memoText;
                break;
            case "closingMemoText":
                this.domain.record.closingEdited = false;
                this.domain.record.closingMemoText = memoText;
                break;
            case "footerText":
                this.domain.record.footerEdited = false;
                this.domain.record.reportFooterMemoText = memoText;
                break;
            default:
                break;
        }
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.leavingState, transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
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

    checkShouldPreventStateChange(leavingState, goingToState) {
        let shouldPreventStateChange = false;
        let allowedState = [
            'app.ncprocessreporttype.ncprocessreporttypeintroduction',
            'app.ncprocessreporttype.ncprocessreporttypegeneral',
            'app.ncprocessreporttype.ncprocessreporttypebodyandclosing'
        ];
        if (allowedState.indexOf(leavingState) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }
}