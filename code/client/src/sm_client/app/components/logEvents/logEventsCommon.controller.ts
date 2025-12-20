import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {LogEventsDomain} from "./logEvents.domain";
export class LogEventsCommonController extends BaseComponentController {
    domain: LogEventsDomain;
    navigationService: NavigationService;

    constructor(name: string, logEventsDomain: LogEventsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, logEventsDomain, tipSharedService, router);
        this.domain = logEventsDomain;
        // Removed UI-Router reference - replaced with NavigationService

        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        // MIGRATION: Replaced router.navigate with navigate, removed queryParams wrapper
        if (reload) {
            this.navigate([url], {reload: url});
        } else {
            this.navigate([url]);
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

    // MIGRATION: Replaced legacy state URLs with mapped route URLs
    navToListTab() : void {
        this.navToTab('/app/logevents/logeventslist');
    }

    navToQueryTab() : void {
        this.navToTab('/app/logevents/logeventsquery');
    }

    navToFormViewTab() : void {
        this.navToTab('/app/logevents/logeventsformview');
    }

}
