import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmCurrentRatingService } from "./smCurrentRating.svc";

@Component({
    templateUrl: './smCurrentRating.html',
    selector: 'sm-current-rating'
})
export class SmCurrentRatingComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierMasterService: SupplierMasterService, public smCurrentRatingService: SmCurrentRatingService) {
		super('smCurrentRating', domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        
    }
}