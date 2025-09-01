import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain } from "./loggedInUsers.domain";

export class LoggedInUsersCommonController extends BaseComponentController{
    domain: LoggedInUsersDomain;

    constructor(name: string, loggedInUsersDomain:LoggedInUsersDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, loggedInUsersDomain, tipSharedService);
        this.domain = loggedInUsersDomain;
    }

    navToTab(url: string): void {
        this.router.navigate([this.navigationService.getRouteForState(url)]);
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}