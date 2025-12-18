import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, computed } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetCategoryListService } from './assetCategoryList.service';
import {AssetCategoryDomain, AssetCategoryDomainEventTypes} from '../assetCategory.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GtCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
@Component({
	selector: 'asset-category-list',
	templateUrl: './assetCategoryList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssetCategoryList extends BaseComponentController implements OnInit, OnDestroy {
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    gridInfo = computed<CodeMaintenanceGridInfo<GtCategoryResponseDTO>>(() => {
        const baseGridConfig = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.ASSET_CATEGORY_LIST_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.ASSET_CATEGORY_LIST_GENERIC_NAME
        };

        const listComp = this.codeMaintenanceListComponent();
        const dataGrid = this.domain.dataGridSignal();

        if (!listComp || !dataGrid) {
            return baseGridConfig;
        }

        return GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtCategoryResponseDTO, AssetCategoryDomainEventTypes>(
            baseGridConfig,
            this.angularDataService,
            this.domain,
            listComp.changeSelectedRow.bind(listComp),
            this.assetCategoryListService.getListGridColumns(this.lang()),
            listComp.navToTab.bind(listComp)
        );
    });

    constructor(readonly assetCategoryListService: AssetCategoryListService, readonly angularDataService: AngularDataService,
        readonly domain: AssetCategoryDomain,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, router: Router) {
        super("assetCategoryList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
