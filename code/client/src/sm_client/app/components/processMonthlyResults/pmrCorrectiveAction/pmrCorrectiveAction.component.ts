import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";
import {PmrCorrectiveActionService} from "./pmrCorrectiveAction.service";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {SupplierCaTransaction} from "src/sm_client/app/common/dataservice/domain/supplierCaTransaction.model";

@Component({
    selector: 'pmr-corrective-action',
    templateUrl: './pmrCorrectiveAction.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class PmrCorrectiveAction extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ProcessMonthlyResultsDomain;
    pmrCorrectiveActionService: PmrCorrectiveActionService;

    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<SupplierCaTransaction>;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(pmrCorrectiveActionService: PmrCorrectiveActionService, processMonthlyResultsDomain: ProcessMonthlyResultsDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("PmrCorrectiveAction", processMonthlyResultsDomain, tipSharedService, router);
        this.pmrCorrectiveActionService = pmrCorrectiveActionService;
        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_CORRECTIVE_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME;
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
        let gridConfig = GridComponent.getGridDefaultConfig<SupplierCaTransaction>(this.gridListContainer);
        gridConfig.columns = this.pmrCorrectiveActionService.getPmrCorrectiveActionGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}// Missing CommonModule export
