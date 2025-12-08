import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core"
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApprovalGroupDomain } from "./approvalGroup.domain";
import { ApprovalGroupService } from "./approvalGroup.service";
import { ApprovalGroupCommonController } from "./approvalGroupCommon.controller"

@Component({
    selector: 'approval-group',
	templateUrl: './approvalGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class ApprovalGroupComponent extends ApprovalGroupCommonController implements OnInit, OnDestroy {

    constructor(public approvalGroupService: ApprovalGroupService,public domain: ApprovalGroupDomain, tipSharedService: TipSharedService, router: Router) {
        super("approvalgroup", approvalGroupService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor()
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        super.activate();
        this.domain.viewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.screenIsViewOnly = true;
        if (this.userData.menuAccessMap.ACfrmGApprGroups330) {
            if (this.userData.menuAccessMap.ACfrmGApprGroups330.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.screenIsViewOnly = false;
            }
        }
        this.domain.onBusinessUnitUpdated(this.userData);
    }

}// Missing CommonModule export
