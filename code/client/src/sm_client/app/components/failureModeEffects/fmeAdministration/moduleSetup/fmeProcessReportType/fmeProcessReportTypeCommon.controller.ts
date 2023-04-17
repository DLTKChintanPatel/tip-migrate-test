import BaseComponentController from "../../../../baseComponent.controller";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import {FmeProcessReportTypeDomain} from "./fmeProcessReportType.domain";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
import $log from "hlog";
import lodash from "lodash";
import {isObjectNullOrEmpty} from "../../../../../utils/objectUtils";

export class FmeProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name, angularDataService: AngularDataService, fmeProcessReportTypeDomain: FmeProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, fmeProcessReportTypeDomain, tipSharedService);

        this.domain = fmeProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("FMEfrmFmeProcessReportType1111", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.FMEfrmFmeProcessReportType1111 && this.userData.menuAccessMap.FMEfrmFmeProcessReportType1111.accessType == "E");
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
        this.uiRouter.stateService.go('app.fmeprocessreporttype.fmeprocessreporttypelist');
    }

    navToGeneralTab() {
        this.uiRouter.stateService.go('app.fmeprocessreporttype.fmeprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.uiRouter.stateService.go('app.fmeprocessreporttype.fmeprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.uiRouter.stateService.go('app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing');
    }

    loadFmeProcessReportTypeMemoText(memoType, mtsn) {
        let fmeProcessReportTypeIntroRequestDto = {
            "moduleType":   "FME",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.domain.record.businessUnit
        };
        if (fmeProcessReportTypeIntroRequestDto.mtsn != null && fmeProcessReportTypeIntroRequestDto.mtsn != 0) {
            this.tipSharedService.angularDataService.getMemoText( fmeProcessReportTypeIntroRequestDto ).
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
            'app.fmeprocessreporttype.fmeprocessreporttypeintroduction',
            'app.fmeprocessreporttype.fmeprocessreporttypegeneral',
            'app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing'
        ];
        if (allowedState.indexOf(leavingState) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }
}