import lodash from "lodash";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { InfoDrilldownRequestDTO } from "../../common/dataservice/dto/infoDrilldownRequestDTO.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { MessageDialogBoxAngularService } from "../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { RiskManagementDomain } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";

export class RiskManagementCommonController extends BaseComponentController {
    rsksn: number;
    messageDialogBoxService: MessageDialogBoxAngularService;
    angularDataService: AngularDataService;
    constructor(public name: string, public domain: RiskManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: RiskManagementService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.dataService = tipSharedService.dataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.tipSharedService = tipSharedService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.RSKfrmRskProcess1114.accessType') == 'E';
    }

    onInit(): void {
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("rsksn")) {
            let rsksn = url.searchParams.get("rsksn");
            if (rsksn) {
                this.rsksn = Number.parseInt(rsksn);
            }
        } else {
            this.rsksn = this.uiRouter.globals.params.rsksn;
        }
    }
    
    doesUserHasEditMenuAccessOnScreen(): boolean {
        return true && this.domain.userHasEditAccess;
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.domain.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }
}