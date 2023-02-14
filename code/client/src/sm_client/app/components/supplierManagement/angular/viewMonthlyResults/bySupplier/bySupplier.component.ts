import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { BySupplierService } from "./bySupplier.service";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SupplierRating } from "src/sm_client/app/common/dataservice/domain/supplierRating.model";

@Component({
    selector: 'by-supplier',
    templateUrl: './bySupplier.html',
})

export class BySupplier extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    bySupplierService: BySupplierService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    uiRouter: UIRouter;
    vari: any[];
    viewMonthlyResultsService: ViewMonthlyResultsService
    gridContainer: string;
    viewMonthBySupGenericName: string;
    gridConfig: TipGridConfig<SupplierRating>;

    displayMonth: number;
    displayYear: number;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(bySupplierService: BySupplierService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService) {
        super("bySupplier", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        this.bySupplierService = bySupplierService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.gridContainer = "bySupplierGridView";
        this.viewMonthBySupGenericName = this.enums.SUPPLIER_VIEWMONTH_BYSUPPLIER_GENERIC_NAME;

        // this.gridcanedit = false;   
        // this.displayMonth = '';
        // this.displayYear = '';

        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () =>{
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });  
    }
  
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    
    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.viewMonthBySupGenericName, this.dataGrid.getGridInstance());
        let self = this;

        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }  

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });  
    }

    listGridConfig(vari) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);

        gridConfig['columns'] = this.bySupplierService.getSupplierGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);  
            e.component.selectRowsByIndexes([0])
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            if(e.selectedRowsData.length){
                this.displayYear = e.selectedRowsData[0].ratingYear; 
                this.displayMonth = e.selectedRowsData[0].ratingMonth; 
            } 
        }

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    // getQueryData(){
    //     this.viewMonthlyResultsService.getMonthlyResultsData(); 
    // }

    // clearFields(){
    //     this.viewMonthlyResultsService.resetMonthlyResultsDataFilters();
    // }

    // getParamBase(){
    //     let userData = this.dataService.getUser().getUserData();
    //     return {
    //             "loginId" : userData.loginId,
    //             "businessUnit" : userData.businessUnit,
    //            // "partNumber" : this.partNumber
    //     } 
    // }
}