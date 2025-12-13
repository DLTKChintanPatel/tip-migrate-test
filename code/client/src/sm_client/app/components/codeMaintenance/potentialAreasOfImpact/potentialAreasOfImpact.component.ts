'use strict';
import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {PotentialAreasOfImpactService} from './potentialAreasOfImpact.service';
import {PotentialAreasOfImpactDomain} from './potentialAreasOfImpact.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {PotentialAreasOfImpactSaveUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'potential-areas-of-impact',
    templateUrl: './potentialAreasOfImpact.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class PotentialAreasOfImpact extends BaseComponentController implements OnInit, OnDestroy{
	headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(readonly potentialAreasOfImpactService: PotentialAreasOfImpactService, 
        readonly angularDataService: AngularDataService, readonly domain: PotentialAreasOfImpactDomain,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("potentialAreasOfImpact", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().POTENTIAL_AREAS_OF_IMPACT);
        this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params : PotentialAreasOfImpactSaveUpdateRequestDTO = {
            "rskPotAreaOfImpact": {
                ...this.domain.getCurrentSelectedRecord(),
                "RStatus" : isReactivating ? "A" : "I"
            },
            "businessUnit":         this.userData.businessUnit,
            "reactivate":           isReactivating
        };
        this.potentialAreasOfImpactService.updateSaveRskPotentialAreasOfImpactRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage("POTENTIAL_AREAS_OF_IMPACT"));
                    this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const headerComp = this.headerButtonRowComponent();
                    if (headerComp) {
                        headerComp.removeFromGrid();
                        headerComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }
}
