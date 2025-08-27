import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitInterfaceService } from "./businessUnitInterface.service";
import { BusinessUnitInterfaceCommonController } from "./businessUnitInterfaceCommon.controller";
// TODO: Fix hlog import - import $log from "hlog";

@Component({
    selector: 'business-unit-interface',
    templateUrl: './businessUnitInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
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

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.domain.saveDataDisable && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
    
}// Missing CommonModule export
