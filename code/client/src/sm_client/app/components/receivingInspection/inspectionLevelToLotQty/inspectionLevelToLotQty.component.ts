import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { InspectionLevelToLotQtyCommonController } from "./inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "./inspectionLevelToLotQty.domain";
import { InspectionLevelToLotQtyService } from "./inspectionLevelToLotQty.service";
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';

@Component({
    selector: 'inspection-level-to-lot-qty',
    templateUrl: './inspectionLevelToLotQty.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule
    ]
})

export class InspectionLevelToLotQty extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionLevelToLotQtyService: InspectionLevelToLotQtyService;
    angularDataService: AngularDataService;
    domain: InspectionLevelToLotQtyDomain;
    navigationService: NavigationService;
    vari: any[];

    constructor(inspectionLevelToLotQtyService: InspectionLevelToLotQtyService, angularDataService: AngularDataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("inspectionLevelToLotQty", angularDataService, navigationService, inspectionLevelToLotQtyDomain, tipSharedService);
        
        this.inspectionLevelToLotQtyService = inspectionLevelToLotQtyService;
        this.angularDataService = angularDataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        let self = this;
    
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', (event) => {
            // TODO: Fix hlog usage - $log.info("InspectionLevelToLotQty tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.validateUnAuthorizedAccess("MDfrmInspLevelToLotQty953", "NOT_AUTHORIZED");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
