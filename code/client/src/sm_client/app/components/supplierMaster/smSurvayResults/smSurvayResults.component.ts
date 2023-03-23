import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmSurvayResultsService } from "./smSurvayResults.svc";

@Component({
    templateUrl: './smSurvayResults.html',
    selector: 'sm-survay-results'
})
export class SmSurvayResultsComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierMasterService: SupplierMasterService, public smSurvayResultsService: SmSurvayResultsService) {
		super('smSurvayResults', domain, tipSharedService, notificationService, supplierMasterService);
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