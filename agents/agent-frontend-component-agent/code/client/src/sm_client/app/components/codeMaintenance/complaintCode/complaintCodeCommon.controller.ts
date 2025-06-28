
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {ComplaintCodeDomain} from './complaintCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

export class ComplaintCodeCommonController extends BaseComponentController {
    domain: ComplaintCodeDomain;
    uiRouter: UIRouter;
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, complaintCodeDomain: ComplaintCodeDomain,
                 messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, complaintCodeDomain, tipSharedService);
        this.domain = complaintCodeDomain;
        this.uiRouter = uiRouter;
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
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodeformview');
    }
}
