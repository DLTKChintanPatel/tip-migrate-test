import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmAddressService } from "./smAddress.svc";

@Component({
    templateUrl: './smAddress.html',
    selector: 'sm-address'
})
export class SmAddressComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierMasterService: SupplierMasterService, public smAddressService: SmAddressService) {
		super('smAddress', domain, tipSharedService, notificationService, supplierMasterService);
    }
    ngAfterViewInit(): void {
        
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit()
    }
}
