import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {LogEventsDomain} from "./logEvents.domain";
import {UIRouter} from "@uirouter/core";

export class LogEventsCommonController extends BaseComponentController {
    domain: LogEventsDomain;
    uiRouter: UIRouter;

    constructor(name: string, logEventsDomain: LogEventsDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, logEventsDomain, tipSharedService);
        this.domain = logEventsDomain;
        this.uiRouter = tipSharedService.uiRouter;

        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.uiRouter.stateService.go(url, {}, {reload:url});
        } else {
            this.uiRouter.stateService.go(url);
        }

    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.SNfrmSnLogEvents5 ? this.userData.menuAccessMap.SNfrmSnLogEvents5.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isViewOnlyUIConfig() : boolean{
        return this.domain.accessType != 'E';
    }

    navToListTab() : void {
        this.navToTab('app.logevents.logeventslist');
    }

    navToQueryTab() : void {
        this.navToTab('app.logevents.logeventsquery');
    }

    navToFormViewTab() : void {
        this.navToTab('app.logevents.logeventsformview');
    }

}
