import BaseComponentController from "../../../../baseComponent.controller";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import {ChProcessReportTypeDomain} from "./chProcessReportType.domain";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
import $log from "hlog";
import lodash from "lodash";
import {isObjectNullOrEmpty} from "../../../../../utils/objectUtils";

export class ChProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name, angularDataService: AngularDataService, chProcessReportTypeDomain: ChProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, chProcessReportTypeDomain, tipSharedService);

        this.domain = chProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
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
        this.uiRouter.stateService.go('app.chprocessreporttype.chprocessreporttypelist');
    }

    navToGeneralTab() {
        this.uiRouter.stateService.go('app.chprocessreporttype.chprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.uiRouter.stateService.go('app.chprocessreporttype.chprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.uiRouter.stateService.go('app.chprocessreporttype.chprocessreporttypebodyandclosing');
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
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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