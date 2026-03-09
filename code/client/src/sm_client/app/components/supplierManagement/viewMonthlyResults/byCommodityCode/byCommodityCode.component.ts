import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { ByCommodityCodeService } from "./byCommodityCode.service";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SupplierRating } from "src/sm_client/app/common/dataservice/domain/supplierRating.model";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'by-commodity-code',
    templateUrl: './byCommodityCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class ByCommodityCode extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    byCommodityCodeService: ByCommodityCodeService;
    angularDataService: AngularDataService;
    domain: ViewMonthlyResultsDomain;
    navigationService: NavigationService;
    viewMonthlyResultsService: ViewMonthlyResultsService;
    gridContainer: string;
    viewMonthCommodityGenericName: string;

    displayMonth: number;
    displayYear: number;
    displayCommodityCode: string;

    gridConfig: TipGridConfig<SupplierRating>;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(byCommodityCodeService: ByCommodityCodeService, angularDataService: AngularDataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService, router: Router) {
        super("byCommodityCode", angularDataService, navigationService, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService, router);
        this.byCommodityCodeService = byCommodityCodeService;
        this.angularDataService = angularDataService;
        this.domain = viewMonthlyResultsDomain;
        this.navigationService = navigationService;
        this.gridContainer = "byCommodityCodeGridView";
        this.viewMonthCommodityGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_VIEWMONTH_BYCOMMODITY_GENERIC_NAME;

        this.displayCommodityCode = '';
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.viewMonthCommodityGenericName, this.dataGrid.getGridInstance());
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                this.gridConfig = this.listGridConfig();
            });
        } else {
            this.gridConfig = this.listGridConfig();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);

        gridConfig['columns'] = this.byCommodityCodeService.getSupplierAndCommodityGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            e.component.selectRowsByIndexes([0])
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if(e.selectedRowsData.length){
                this.displayYear = e.selectedRowsData[0].ratingYear; 
                this.displayMonth = e.selectedRowsData[0].ratingMonth; 
                this.displayCommodityCode = e.selectedRowsData[0].commodity; 
            } 
        }
        
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}// Missing CommonModule export
