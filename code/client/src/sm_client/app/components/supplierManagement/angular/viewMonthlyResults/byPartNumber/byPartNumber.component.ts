import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { ByPartNumberService } from "./byPartNumber.service";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'by-part-number',
    templateUrl: './byPartNumber.html',
})

export class ByPartNumber extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    byPartNumberService: ByPartNumberService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    viewMonthlyResultsService: ViewMonthlyResultsService

    gridContainer: string;
    viewMonthByPartGenericName: string;
    gridConfig: TipGridConfig<any>;

    displayMonth: number;
    displayYear: number;
    displayPartNumber: string;

    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(byPartNumberService: ByPartNumberService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService) {
        super("byPartNumber", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        this.byPartNumberService = byPartNumberService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.gridContainer = "byPartNumberGridView";
        this.viewMonthByPartGenericName = this.enums.SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME;
        // this.displayMonth = '';
        // this.displayYear = '';
        // this.displayPartNumber = '';
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });          
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.viewMonthByPartGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.dataService.returnLanguage();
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
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            e.component.selectRowsByIndexes([0])
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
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
}