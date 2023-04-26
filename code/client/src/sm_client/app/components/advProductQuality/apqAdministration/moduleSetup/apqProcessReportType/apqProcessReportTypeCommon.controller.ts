import BaseComponentController from "../../../../baseComponent.controller";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import {ApqProcessReportTypeDomain} from "./apqProcessReportType.domain";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
import $log from "hlog";
import lodash from "lodash";
import {isObjectNullOrEmpty} from "../../../../../utils/objectUtils";

export class ApqProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: ApqProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name, angularDataService: AngularDataService, apqProcessReportTypeDomain: ApqProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, apqProcessReportTypeDomain, tipSharedService);

        this.domain = apqProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("APQfrmApqPrcessReport1080", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.APQfrmApqPrcessReport1080 && this.userData.menuAccessMap.APQfrmApqPrcessReport1080.accessType == "E");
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
        this.uiRouter.stateService.go('app.apqprocessreporttype.apqprocessreporttypelist');
    }

    navToGeneralTab() {
        this.uiRouter.stateService.go('app.apqprocessreporttype.apqprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.uiRouter.stateService.go('app.apqprocessreporttype.apqprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.uiRouter.stateService.go('app.apqprocessreporttype.apqprocessreporttypebodyandclosing');
    }

    loadApqProcessReportTypeMemoText(memoType, mtsn) {
        let apqProcessReportTypeIntroRequestDto = {
            "moduleType":   "APQ",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.record.businessUnit
        };
        if (apqProcessReportTypeIntroRequestDto.mtsn != null && apqProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.tipSharedService.angularDataService.getMemoText( apqProcessReportTypeIntroRequestDto ).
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
            case "introText":
                this.domain.record.introTextUpdated = false;
                this.domain.record.introText = memoText;
                break;
            case "headerText":
                this.domain.record.pageHeaderTextUpdated = false;
                this.domain.record.pageHeaderText = memoText;
                break;
            case "closeText":
                this.domain.record.closeTextUpdated = false;
                this.domain.record.closeText = memoText;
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
            'app.apqprocessreporttype.apqprocessreporttypeintroduction',
            'app.apqprocessreporttype.apqprocessreporttypegeneral',
            'app.apqprocessreporttype.apqprocessreporttypebodyandclosing'
        ];
        if (allowedState.indexOf(leavingState) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }
}