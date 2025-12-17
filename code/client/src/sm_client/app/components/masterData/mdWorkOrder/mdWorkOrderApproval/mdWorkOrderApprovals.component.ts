import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, ChangeDetectorRef } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MdWorkOrderApprovalsComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {

    // Signal properties
    approvalViewOnlySignal = signal<boolean>(true);

    // Backward-compatible getter and setter
    get approvalViewOnly(): boolean { return this.approvalViewOnlySignal(); }
    set approvalViewOnly(value: boolean) { this.approvalViewOnlySignal.set(value); this.cdr.markForCheck(); }

    // Non-signal properties
    thisContext: any;

    constructor(
        mdWorkOrderApprovalsService: MdWorkOrderApprovalsService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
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
