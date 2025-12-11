'use strict';
import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { PotentialAreasOfImpactQueryService } from './potentialAreasOfImpactQuery.service';
import {PotentialAreasOfImpactDomain} from '../potentialAreasOfImpact.domain';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PotentialAreasOfImpactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'potential-areas-of-impact-query',
	templateUrl: './potentialAreasOfImpactQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PotentialAreasOfImpactQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly potentialAreasOfImpactQueryService: PotentialAreasOfImpactQueryService, 
        readonly angularDataService: AngularDataService, readonly domain: PotentialAreasOfImpactDomain, 
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("potentialAreasOfImpactQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onQueryDataChange(property: string, value: string): void {
        this.domain.queryDataSignal.update(q => ({ ...q, [property]: value }));
    }

    queryData(): void {
        const params: PotentialAreasOfImpactRequestDTO = {
            "potAreaOfImpactName": this.domain.queryData.potentialAreasOfImpact,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             this.domain.queryData.active ? "A" : "I",
            "queryLbu":            this.domain.queryData.usingChildren
        };

        this.potentialAreasOfImpactQueryService.getPotentialAreasOfImpactList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.potentialAreasOfImpactList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    const queryComp = this.queryComponent();
                    if (queryComp) {
                        queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            });
    }
}
