import { Router } from '@angular/router';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {ComplaintCodeDomain} from './complaintCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

export class ComplaintCodeCommonController extends BaseComponentController {
    domain: ComplaintCodeDomain;
    navigationService: NavigationService;
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, complaintCodeDomain: ComplaintCodeDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, complaintCodeDomain, tipSharedService, router);
        this.domain = complaintCodeDomain;
        // Removed UI-Router reference - replaced with NavigationService
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmComplaintCode953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.MDfrmComplaintCode953 && this.userData.menuAccessMap.MDfrmComplaintCode953.accessType == "E");
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/complaintcode/complaintcodelist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/complaintcode/complaintcodequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/complaintcode/complaintcodeformview']);
    }
}
