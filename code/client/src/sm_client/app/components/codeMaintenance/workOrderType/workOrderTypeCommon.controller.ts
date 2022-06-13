import BaseComponentController from "../../baseComponent.controller";
import {UIRouter} from "@uirouter/core";
import DataService from "../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeDomain} from "./workOrderType.domain";

export class WorkOrderTypeCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: WorkOrderTypeDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, workOrderTypeDomain: WorkOrderTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, rootScope: any) {
        super(name, dataService, uiRouter, workOrderTypeDomain, rootScope);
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
