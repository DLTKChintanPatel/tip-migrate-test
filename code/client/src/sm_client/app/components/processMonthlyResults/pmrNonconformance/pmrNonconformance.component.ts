import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";
import {PmrNonconformanceService} from "./pmrNonconformance.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {SupplierNCLineRecords} from "src/sm_client/app/common/dataservice/domain/supplierNCLineRecords.model";
import {SrBaseScale} from "src/sm_client/app/common/dataservice/domain/srBaseScale.model";

@Component({
    selector: 'pmr-nonconformance',
    templateUrl: './pmrNonconformance.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class PmrNonconformance extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ProcessMonthlyResultsDomain;
    pmrNonconformanceService: PmrNonconformanceService;

    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<SupplierNCLineRecords>;

    gridContainerEarlyLate: string;
    gridGenericNameEarlyLate: string;
    gridConfigEarlyLate: TipGridConfig<SrBaseScale>;

    @ViewChild("nonConformanceDataGrid") nonConformanceDataGrid: GridComponent;

    constructor(pmrNonconformanceService: PmrNonconformanceService, processMonthlyResultsDomain: ProcessMonthlyResultsDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("PmrNonconformance", processMonthlyResultsDomain, tipSharedService, router);
        this.pmrNonconformanceService = pmrNonconformanceService;
        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_NONCOMFORMANCE_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_NONCOMFORMANCE_GENERIC_NAME;
        this.gridContainerEarlyLate = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_NONCOMFORMANCE_EARLY_LATE_GRID_CONTAINER;
        this.gridGenericNameEarlyLate = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_NC_EARLY_LATE_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.setupGrid();
    }

    setupGrid() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.nonConformanceDataGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.gridConfigEarlyLate = this.listGridConfigEarlyLate();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<SupplierNCLineRecords>(this.gridListContainer);
        gridConfig.columns = this.pmrNonconformanceService.getPODeliveryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGridConfigEarlyLate(){
        let gridConfig = GridComponent.getGridDefaultConfig<SrBaseScale>(this.gridContainerEarlyLate);
        gridConfig.columns = this.pmrNonconformanceService.getEarlyLateGridColumns(this.vari[0]);
        gridConfig.wordWrapEnabled = true;
        delete gridConfig['export'];
        delete gridConfig['columnChooser'];
        return gridConfig;
    }
}// Missing CommonModule export
