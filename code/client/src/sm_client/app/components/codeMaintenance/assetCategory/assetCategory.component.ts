import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {AssetCategoryDomain} from './assetCategory.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { AssetCategoryService } from './assetCategory.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
@Component({
	selector: 'asset-category',
    templateUrl: './assetCategory.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class AssetCategory extends BaseComponentController implements OnInit, OnDestroy{
	headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(readonly assetCategoryService: AssetCategoryService, readonly angularDataService: AngularDataService,
        readonly domain: AssetCategoryDomain,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("assetCategory", angularDataService, navigationService, domain, tipSharedService, router);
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
        warningMessage = warningMessage.replace("%1%", this.lang().ASSET_CATEGORY);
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
        let params = {
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
            "category":     this.domain.getCurrentSelectedRecord().category,
            "categoryDesc": this.domain.getCurrentSelectedRecord().categoryDesc,
            "status":       isReactivating ? "A" : "I",
        };
        this.assetCategoryService.deleteAssetCategory(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const headerComp = this.headerButtonRowComponent();
                    if (headerComp) {
                        headerComp.removeFromGrid();
                        headerComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            });
    }
}
