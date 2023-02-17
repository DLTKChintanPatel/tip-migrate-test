import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { BusinessUnitSetupDomain } from "./businessUnitSetup.domain";
import { BusinessUnitSetupService } from "./businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "./businessUnitSetupCommon.controller";

@Component({
    selector: 'business-unit-setup',
    templateUrl: './businessUnitSetup.html',
})
export class BusinessUnitSetupComponent extends BusinessUnitSetupCommonController implements OnInit, AfterViewInit, OnDestroy {

    gridGtHelper: GridHelper;

    constructor(businessUnitSetupService: BusinessUnitSetupService, domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService) {
        super("businessUnitSetup", domain, tipSharedService, businessUnitSetupService);
        super.activate();
    }
    ngOnInit(): void {
        
    }

    ngAfterViewInit(): void {
    }


    ngOnDestroy(): void {
        
    }


}