import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";

@Component({
    selector: 'sfe-Test-Inspect',
    templateUrl: './sfeTestInspect.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeTestInspectComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy {
        constructor(shopfloorexecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, 
            tipSharedService: TipSharedService, router: Router ) {

        super("sfeTestInspect", shopfloorexecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
