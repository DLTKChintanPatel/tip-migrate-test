import { Component, OnDestroy, OnInit } from "@angular/core";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { MdWorkOrderApprovalsService } from "./mdWorkOrderApprovals.service";



@Component({
    selector: 'md-work-order-approvals',
    templateUrl: './mdWorkOrderApprovals.html'
})
export class MdWorkOrderApprovalsComponent extends BaseComponentController implements OnInit, OnDestroy {

    approvalViewOnly: boolean;
    thisContext: any;
    constructor(mdWorkOrderApprovalsService: MdWorkOrderApprovalsService,public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super("mdWorkOrderApprovals", tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.approvalViewOnly = true;
        this.thisContext = this;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    
}