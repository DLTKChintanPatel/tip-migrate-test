import BaseComponentController from "src/sm_client/app/components/baseComponent.controller"
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service"
import { CheckInTransactionDomain } from "./checkInTransaction.domain"
import { CheckInTransactionService } from "./checkInTransaction.service";

export class CheckInTransactionCommonController extends BaseComponentController {
    constructor(name: string, public checkInTransactionService: CheckInTransactionService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        super.onInit();
    }
}