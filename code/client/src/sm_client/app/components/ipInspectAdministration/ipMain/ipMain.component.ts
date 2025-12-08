import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { IpMainDomain } from "./ipMain.domain";
import { IpMainService } from "./ipMain.service";
import { IpMainCommonController } from "./ipMainCommon.controller";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'ip-main',
    templateUrl: './ipMain.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class IpMainComponent extends IpMainCommonController implements OnInit, OnDestroy {

    constructor(ipMainService: IpMainService, domain: IpMainDomain, tipSharedService: TipSharedService, router: Router) {

        super('ipMain', ipMainService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.getIPTypeList();
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
}