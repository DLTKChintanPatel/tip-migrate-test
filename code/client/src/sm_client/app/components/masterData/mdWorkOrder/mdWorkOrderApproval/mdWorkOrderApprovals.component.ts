import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { MdWorkOrderApprovalsService } from "./mdWorkOrderApprovals.service";
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';

@Component({
    selector: 'md-work-order-approvals',
    templateUrl: './mdWorkOrderApprovals.html',
    standalone: true,
    imports: [
        GenericApprovalComponent
    ]
})
export class MdWorkOrderApprovalsComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {

    approvalViewOnly: boolean;
    thisContext: any;
    constructor(mdWorkOrderApprovalsService: MdWorkOrderApprovalsService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("mdWorkOrderApprovals", domain, tipSharedService, router);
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
    
}// Missing CommonModule export
