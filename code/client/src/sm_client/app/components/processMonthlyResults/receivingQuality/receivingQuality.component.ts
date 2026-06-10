import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";
import {ReceivingQualityService} from "./receivingQuality.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {SupplierRIQuality} from "src/sm_client/app/common/dataservice/domain/supplierRIQuality.model";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'pmr-receiving-quality',
    templateUrl: './receivingQuality.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipAttributeDirectivesModule
    ]
})
export class ReceivingQuality extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ProcessMonthlyResultsDomain;
    receivingQualityService: ReceivingQualityService;

    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<SupplierRIQuality>;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(receivingQualityService: ReceivingQualityService, processMonthlyResultsDomain: ProcessMonthlyResultsDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("receivingQuality", processMonthlyResultsDomain, tipSharedService, router);
        this.receivingQualityService = receivingQualityService;
        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_QUALITY_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_QUALITY_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.setupGrid();
    }

    setupGrid() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<SupplierRIQuality>(this.gridListContainer);
        gridConfig.columns = this.receivingQualityService.getReceivingQualityGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
