import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { ByPartNumberService } from "./byPartNumber.service";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SupplierRating } from "src/sm_client/app/common/dataservice/domain/supplierRating.model";

@Component({
    selector: 'by-part-number',
    templateUrl: './byPartNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class ByPartNumber extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    byPartNumberService: ByPartNumberService;
    angularDataService: AngularDataService;
    domain: ViewMonthlyResultsDomain;
    navigationService: NavigationService;
    vari: any[];
    viewMonthlyResultsService: ViewMonthlyResultsService

    gridContainer: string;
    viewMonthByPartGenericName: string;
    gridConfig: TipGridConfig<SupplierRating>;

    displayMonth: number;
    displayYear: number;
    displayPartNumber: string;

    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(byPartNumberService: ByPartNumberService, angularDataService: AngularDataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService, router: Router) {
        super("byPartNumber", angularDataService, navigationService, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService, router);
        this.byPartNumberService = byPartNumberService;
        this.angularDataService = angularDataService;
        this.domain = viewMonthlyResultsDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridContainer = "byPartNumberGridView";
        this.viewMonthByPartGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME;
        this.displayPartNumber = '';
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });          
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.viewMonthByPartGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.angularDataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
    }

    ngOnInit(): void {
        super.onInit();
      
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    listGridConfig(vari) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);

        gridConfig['columns'] = this.byPartNumberService.getSupplierAndPartGridColumns(vari[0]);
        gridConfig['height'] = 500;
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
                this.displayPartNumber = e.selectedRowsData[0].partNumber; 
            } 
        }
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}// Missing CommonModule export
