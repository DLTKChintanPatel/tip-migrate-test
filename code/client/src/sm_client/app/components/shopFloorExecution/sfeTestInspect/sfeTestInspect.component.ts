import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";

@Component({
    selector: 'sfe-Test-Inspect',
    templateUrl: './sfeTestInspect.html',
    standalone: false
})
export class SfeTestInspectComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy {
        constructor(shopfloorexecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, 
            tipSharedService: TipSharedService ) {

        super("sfeTestInspect", shopfloorexecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService);
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
