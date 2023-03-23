import lodash from "lodash";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain } from "./loggedInUsers.domain";

export class LoggedInUsersCommonController extends BaseComponentController{
    domain: LoggedInUsersDomain;

    constructor(name: string, loggedInUsersDomain:LoggedInUsersDomain , tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, loggedInUsersDomain, tipSharedService);
        this.domain = loggedInUsersDomain;
        //this.setAccess();
    }

    navToTab(url: string): void {
        this.uiRouter.stateService.go(url);
    }

    /* 
    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                        this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }
    */

    /*
    setAccess() : void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = lodash.get(this.userData.menuAccessKey[this.domain.getMenuAccessKey()],"accessKey", null);
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }
    */

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}