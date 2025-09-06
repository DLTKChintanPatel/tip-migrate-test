import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";
import {ReceivingDeliveryService} from "./receivingDelivery.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";

import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {SupplierRIDelivery} from "src/sm_client/app/common/dataservice/domain/supplierRIDelivery.model";
import {SrBaseScale} from "src/sm_client/app/common/dataservice/domain/srBaseScale.model";

@Component({
    selector: 'pmr-receiving-delivery',
    templateUrl: './receivingDelivery.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class ReceivingDelivery extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ProcessMonthlyResultsDomain;
    receivingDeliveryService: ReceivingDeliveryService;

    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<SupplierRIDelivery>;

    gridContainerEarlyLate: string;
    gridGenericNameEarlyLate: string;
    gridConfigEarlyLate: TipGridConfig<SrBaseScale>;

    fromState: string;
    stateParams: any;

    @ViewChild("receivingDeliveryGridData") receivingDeliveryGridData: GridComponent;
    constructor(receivingDeliveryService: ReceivingDeliveryService, processMonthlyResultsDomain: ProcessMonthlyResultsDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("receivingDelivery", processMonthlyResultsDomain, tipSharedService, router);
        this.receivingDeliveryService = receivingDeliveryService;
        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_DELIVERY_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_DELIVERY_GENERIC_NAME;
        this.gridContainerEarlyLate = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_DELIVERY_EARLY_LATE_GRID_CONTAINER;
        this.gridGenericNameEarlyLate = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PMR_DELIVERY_EARLY_LATE_GENERIC_NAME;
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.stateParams = this.navigationService.getCurrentParams();
        if(this.fromState == "app.suppliermaster.smratinghistory" && this.stateParams){
            this.domain.ratingMonth = parseInt(this.stateParams.ratingMonth);
            this.domain.ratingYear = parseInt(this.stateParams.ratingYear);
            this.setToFromDates();
            this.clickCalculate(this.stateParams);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.setupGrid();
    }

    setupGrid() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.receivingDeliveryGridData.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.gridConfigEarlyLate = this.listGridConfigEarlyLate();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<SupplierRIDelivery>(this.gridListContainer);
        gridConfig.columns = this.receivingDeliveryService.getReceivingDeliveryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGridConfigEarlyLate(){
        let gridConfig = GridComponent.getGridDefaultConfig<SrBaseScale>(this.gridContainerEarlyLate);
        gridConfig.columns = this.receivingDeliveryService.getEarlyLateGridColumns(this.vari[0]);
        gridConfig.wordWrapEnabled = true;
        delete gridConfig['export'];
        delete gridConfig['columnChooser'];
        return gridConfig;
    }
}// Missing CommonModule export
