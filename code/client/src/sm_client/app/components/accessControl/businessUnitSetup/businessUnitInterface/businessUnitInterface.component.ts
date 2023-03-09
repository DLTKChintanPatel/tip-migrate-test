import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitInterfaceService } from "./businessUnitInterface.service";
import { BusinessUnitInterfaceCommonController } from "./businessUnitInterfaceCommon.controller";



@Component({
    selector: 'business-unit-interface',
    templateUrl: './businessUnitInterface.html',
})
export class BusinessUnitInterfaceComponent extends BusinessUnitInterfaceCommonController implements OnInit, OnDestroy {
    
    screenIsViewOnly: boolean;
    
    constructor(private businessUnitInterfaceService: BusinessUnitInterfaceService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService) {

        super("businessUnitInterface", domain, tipSharedService, businessUnitSetupService);
    }

    ngOnInit(): void {
        super.onInit();
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
}