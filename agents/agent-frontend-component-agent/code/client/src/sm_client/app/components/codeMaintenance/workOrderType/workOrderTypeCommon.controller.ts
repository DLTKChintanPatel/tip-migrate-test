import BaseComponentController from "../../baseComponent.controller";
import {UIRouter} from "@uirouter/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeDomain} from "./workOrderType.domain";

export class WorkOrderTypeCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: WorkOrderTypeDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, workOrderTypeDomain: WorkOrderTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, workOrderTypeDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = workOrderTypeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmWorkOrderType953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmWorkOrderType953?.accessType == "E");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workordertype.workordertypelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workordertype.workordertypequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workordertype.workordertypeformview');
    }

}
