import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { SupplierGridViewService } from "./supplierGridView.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import DataSource from "devextreme/data/data_source";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { SupplierMonthlyResult } from "src/sm_client/app/common/dataservice/domain/supplierMonthlyResult.model";

@Component({
    selector: 'supplier-grid-view',
    templateUrl: './supplierGridView.html',
})

export class SupplierGridView extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    supplierGridViewService: SupplierGridViewService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    gridContainer: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;

    supplierViewMonthListGenericName: string;
    supplierViewMonthListDataGrid: GridComponent;

    mapSource: any;
    gridConfig: TipGridConfig<SupplierMonthlyResult>;
    viewMonthlyResultsService: ViewMonthlyResultsService
    fromName: string;

    constructor(supplierGridViewService: SupplierGridViewService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService, 
                viewMonthlyResultsService: ViewMonthlyResultsService) {
        super("supplierGridView", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        this.supplierGridViewService = supplierGridViewService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.viewMonthlyResultsService = viewMonthlyResultsService;

        this.fromName = tipSharedService.rootScope.previousState;
        $log.info("previous state: " + this.fromName);
        this.gridContainer = "supplierGridViewGridView";
    }

    ngOnInit(): void {
        super.onInit();
        this.supplierViewMonthListGenericName = this.enums.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.supplierViewMonthListGenericName, this.dataGrid.getGridInstance());
        this.supplierViewMonthListDataGrid = this.dataGrid;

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

        $log.info("listLoaded: " + this.viewMonthlyResultsService.listLoaded);

        if ( !this.viewMonthlyResultsService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.viewmonthlyresults") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.viewMonthlyResultsService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
        }

        this.mapSource = new DataSource({
            "store":    this.viewMonthlyResultsService.monthlyResultList,
            "paginate": false
        });
  
        this.subscribeToEventQueueService(this.domain, 'SELECTED_SUPPLIER_CHANGED', () => {
            self.changeSelectedRow();
        });
    }

    listGridConfig(vari) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);

        gridConfig['columns'] = this.supplierGridViewService.getSupplierGridViewColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        //let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //superOnRowScroll(e);
            if (e.selectedRowsData.length) {
                this.viewMonthlyResultsService.resultsFilters.supplierHeader = e.selectedRowsData[0].supplier;
                this.viewMonthlyResultsService.resultsFilters.supplierNameHeader = e.selectedRowsData[0].supplierName;
            }
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let self1 = this;
            $log.info('onContentReady', e);
            let dataGrid = this.supplierViewMonthListDataGrid.getGridInstance();
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.viewMonthlyResultsService.supplierIndex = 0;
                e.component.selectRowsByIndexes([this.viewMonthlyResultsService.supplierIndex]);
            } else if (this.viewMonthlyResultsService.supplierIndex || this.viewMonthlyResultsService.supplierIndex >= 0) {
                e.component.selectRowsByIndexes([this.viewMonthlyResultsService.supplierIndex]);
            }
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            self1.viewMonthlyResultsService.sortedFilteredSupplierList = this.mapSource.store()._array;
            // self1.supplierGridViewService.multipleSuppliers =  self1.supplierGridViewService.sortedFilteredSupplierList.length > 0;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        self1.viewMonthlyResultsService.sortedFilteredSupplierList = items;
                        // self1.supplierGridViewService.multipleSuppliers =  self1.supplierGridViewService.sortedFilteredSupplierList.length > 0;
                    });
            }
        };

        gridConfig['onRowClick'] = (e) =>{
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.viewMonthlyResultsService.supplierIndex = e.rowIndex;
                this.selectPOLine(e.data);
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.suppliermanagement.angularviewmonthlyresults.angularbysupplier');
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.supplierViewMonthListDataGrid.getGridInstance();
        dataGrid.selectRows([this.viewMonthlyResultsService.currentlySelectedSupplierRow], false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}