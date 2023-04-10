import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import {NcProcessReportTypeDomain} from "./ncProcessReportType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {map} from "rxjs/operators";
import $log from "hlog";
import lodash from "lodash";
import {isObjectNullOrEmpty} from "../../../../utils/objectUtils";

export class NcProcessReportTypeCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name, angularDataService: AngularDataService, ncProcessReportTypeDomain: NcProcessReportTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, ncProcessReportTypeDomain, tipSharedService);

        this.domain = ncProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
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
        this.uiRouter.stateService.go('app.ncprocessreporttype.ncprocessreporttypelist');
    }

    navToGeneralTab() {
        this.uiRouter.stateService.go('app.ncprocessreporttype.ncprocessreporttypegeneral');
    }

    navToIntroductionTab() {
        this.uiRouter.stateService.go('app.ncprocessreporttype.ncprocessreporttypeintroduction');
    }

    navToBodyAndClosingTab() {
        this.uiRouter.stateService.go('app.ncprocessreporttype.ncprocessreporttypebodyandclosing');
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