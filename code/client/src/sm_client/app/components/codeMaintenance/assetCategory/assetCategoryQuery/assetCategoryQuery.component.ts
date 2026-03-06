import { Component, OnInit, OnDestroy, viewChild, ChangeDetectionStrategy} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AssetCategoryQueryService } from './assetCategoryQuery.service';
import {AssetCategoryDomain} from '../assetCategory.domain';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'asset-category-query',
	templateUrl: './assetCategoryQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssetCategoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly assetCategoryQueryService: AssetCategoryQueryService, readonly angularDataService: AngularDataService,
        readonly domain: AssetCategoryDomain, readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, router: Router) {
        super("assetCategoryQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    runQuery(){
        const queryData = this.domain.queryData;
        let params = {
            "category":     queryData.category,
            "categoryDesc": queryData.categoryDesc,
            "status":       queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     queryData.usingChildren,
        };
        this.assetCategoryQueryService.listAssetCategory(params)
            .subscribe( data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.gtCategoryList);
                    this.domain.setCurrentRecordIndex(0);
                    this.domain.setCurrentSelectedRecord({});
                    const queryComp = this.queryComponent();
                    if (queryComp) {
                        queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }
}
