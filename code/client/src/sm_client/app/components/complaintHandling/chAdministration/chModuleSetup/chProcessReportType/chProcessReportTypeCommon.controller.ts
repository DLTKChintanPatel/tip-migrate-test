import BaseComponentController from "../../../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ChProcessReportTypeDomain} from "./chProcessReportType.domain";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

export class ChProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(name, angularDataService: AngularDataService, chProcessReportTypeDomain: ChProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, chProcessReportTypeDomain, tipSharedService);

        this.domain = chProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    setAccess() {
        this.validateUnAuthorizedAccess("CHfrmChProcessRptSetup506", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.CHfrmChProcessRptSetup506 && this.userData.menuAccessMap.CHfrmChProcessRptSetup506.accessType == "E");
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
        this.navigationService.goToState('app.chprocessreporttype.chprocessreporttypelist');
    }

    navToGeneralTab() {
        this.navigationService.goToState('app.chprocessreporttype.chprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.navigationService.goToState('app.chprocessreporttype.chprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.navigationService.goToState('app.chprocessreporttype.chprocessreporttypebodyandclosing');
    }

    loadChProcessReportTypeMemoText(memoType, mtsn) {
        let chProcessReportTypeIntroRequestDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.record.businessUnit
        };
        if (chProcessReportTypeIntroRequestDto.mtsn != null && chProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.tipSharedService.angularDataService.getMemoText( chProcessReportTypeIntroRequestDto ).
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
            case "introductionText":
                this.domain.record.introductionTextUpdated = false;
                this.domain.record.introductionText = memoText;
                break;
            case "headerText":
                this.domain.record.pageHeaderTextUpdated = false;
                this.domain.record.pageHeaderText = memoText;
                break;
            case "closingText":
                this.domain.record.closingTextUpdated = false;
                this.domain.record.closingText = memoText;
                break;
            case "footerText":
                this.domain.record.pageFooterTextUpdated = false;
                this.domain.record.pageFooterText = memoText;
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
            'app.chprocessreporttype.chprocessreporttypeintroduction',
            'app.chprocessreporttype.chprocessreporttypegeneral',
            'app.chprocessreporttype.chprocessreporttypebodyandclosing'
        ];
        if (allowedState.indexOf(leavingState) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }
}