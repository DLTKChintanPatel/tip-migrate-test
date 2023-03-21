import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmSupplierRecoveryService } from "./smSupplierRecovery.service";

@Component({
    selector: 'sm-supplier-recovery',
    template: ''
    // templateUrl: './smSupplierRecovery.html'
})
export class SmSupplierRecoveryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {

    constructor(public smSupplierRecoveryService: SmSupplierRecoveryService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smSupplierRecovery", domain, tipSharedService, notificationService, supplierMasterService);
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