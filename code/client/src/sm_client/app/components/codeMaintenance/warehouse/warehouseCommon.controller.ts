import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WarehouseDomain } from "./warehouse.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";

export class WarehouseCommonController extends BaseComponentController {
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, warehouseDomain: WarehouseDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, warehouseDomain, tipSharedService, router);
        this.domain = warehouseDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    navToTab(tabName: string): Promise<boolean> {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            return this.navigate([tab.url]);
        }
        return Promise.resolve(false);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}