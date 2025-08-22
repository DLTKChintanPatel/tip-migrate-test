// LINT_TAG 4563001D9A1687B6A01626AD334C3AD24447A6D791D8FEBF426B80BC5A70D01E
'use strict';
import { OnInit, OnDestroy, ViewChild, Component, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LetterDistributionCommonController } from '../letterDistributionCommon.controller';
import { LetterDistributionDomain, LetterDistributionDomainEventTypes, LetterDistributionGridDataType } from '../letterDistribution.domain';
import { LetterDistributionService } from '../letterDistribution.svc';
import { LetterDistributionListService } from './letterDistributionList.svc';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
    selector: 'letter-distribution-list',
    templateUrl: './letterDistributionList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
})
export class LetterDistributionListComponent extends LetterDistributionCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridInfo: CodeMaintenanceGridInfo<LetterDistributionGridDataType> = {};
    letterDistributionListService: LetterDistributionListService;
    
    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, letterDistributionListService: LetterDistributionListService, tipSharedService: TipSharedService) {
        super("letterdistributionlist", letterDistributionDomain, letterDistributionService, tipSharedService);
        this.letterDistributionListService = letterDistributionListService
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadData();
        });
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_LETTER_DISTRIBUTION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_LETTER_DISTRIBUTION_GENERIC_NAME;
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<LetterDistributionGridDataType, LetterDistributionDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.letterDistributionListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    loadData() {
        this.domain.originalGridData.forEach(letterDistribution => {
            let supplierTypeObj = this.domain.supplierTypeList.find(supplierTypeItem => {
                if (letterDistribution.supplierType === null) {
                    return "";
                }
                return letterDistribution.supplierType == supplierTypeItem.vendorType;
            }) || {};
            letterDistribution.supplierTypeDesc = supplierTypeObj.vendorTypeDesc || "";

            let setupTypeObj = this.domain.letterSetupTypeList.find(setupTypeItem => {
                if (letterDistribution.setupType === null) {
                    return "";
                }
                return letterDistribution.setupType == setupTypeItem.configName;
            }) || {};
            letterDistribution.setupType = setupTypeObj.configName || "";

            let srCategoryObj = this.domain.srCategoryList.find(srCategoryItem => {
                if (letterDistribution.srCategory === null) {
                    return "";
                }
                return letterDistribution.srCategory == srCategoryItem.srCategory;
            }) || {};
            letterDistribution.srCategory = srCategoryObj.srCategory || "";
        });
    }
}
