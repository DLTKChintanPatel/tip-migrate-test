'use strict';
import { Component, OnInit, OnDestroy, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ManufacturerSiteQueryService } from './manufacturerSiteQuery.service';
import { ManufacturerSiteDomain } from '../manufacturerSite.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ManufacturerSiteListRequestDTO } from "src/sm_client/app/common/dataservice/dto/manufacturerSiteListRequestDTO.model";
import { TipSharedService } from "../../../../sharedTools/tipSharedService.service";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
    selector: 'manufacturer-site-query',
    templateUrl: './manufacturerSiteQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ManufacturerSiteQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly manufacturerSiteQueryService: ManufacturerSiteQueryService, readonly angularDataService: AngularDataService,
        readonly domain: ManufacturerSiteDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService: NavigationService, readonly tipSharedService: TipSharedService, router: Router) {
        super("manufacturerSiteQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    runQuery() {
        let params: ManufacturerSiteListRequestDTO = {
            manufactureSite: this.domain.queryData.manufactureSite,
            manufactureSiteDesc: this.domain.queryData.manufactureSiteDesc,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            queryLbu: this.domain.queryData.usingChildren,
            businessUnit: this.userData.businessUnit
        };

        this.manufacturerSiteQueryService.getManufacturerSiteList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.manufacturerSiteList || [];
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
