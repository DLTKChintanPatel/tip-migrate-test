import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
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
        this.navigate(['/app/codemaintenance/complaintcode/complaintcodelist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/complaintcode/complaintcodequery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/complaintcode/complaintcodeformview']);
    }
}
