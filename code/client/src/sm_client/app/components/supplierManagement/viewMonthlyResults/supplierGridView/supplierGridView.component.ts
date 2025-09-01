import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { SupplierGridViewService } from "./supplierGridView.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import DataSource from "devextreme/data/data_source";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { SupplierMonthlyResult } from "src/sm_client/app/common/dataservice/domain/supplierMonthlyResult.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'supplier-grid-view',
    templateUrl: './supplierGridView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class SupplierGridView extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy, AfterViewInit{
    supplierGridViewService: SupplierGridViewService;
    angularDataService: AngularDataService;
    domain: ViewMonthlyResultsDomain;

    navigationService: NavigationService;
    vari: any[];
    gridContainer: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    supplierViewMonthListGenericName: string;
    mapSource: any;
    gridConfig: TipGridConfig<SupplierMonthlyResult>;
    viewMonthlyResultsService: ViewMonthlyResultsService
    fromName: string;

    constructor(supplierGridViewService: SupplierGridViewService, angularDataService: AngularDataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService, private router: Router) {
        super("supplierGridView", angularDataService, navigationService, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        this.supplierGridViewService = supplierGridViewService;
        this.angularDataService = angularDataService;
        this.domain = viewMonthlyResultsDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.viewMonthlyResultsService = viewMonthlyResultsService;

        this.fromName = tipSharedService.stateInfoService.getPreviousState();
        // TODO: Fix hlog usage - $log.info("previous state: " + this.fromName);
        this.gridContainer = "supplierGridViewGridView";
    }

    ngOnInit(): void {
        super.onInit();
        this.supplierViewMonthListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME;

        // TODO: Fix hlog usage - $log.info("listLoaded: " + this.viewMonthlyResultsService.listLoaded);

        this.mapSource = new DataSource({
            "store":    this.viewMonthlyResultsService.monthlyResultList,
            "paginate": false
        });

        if ( !this.viewMonthlyResultsService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.viewmonthlyresults") ) {
            // TODO: Fix hlog usage - $log.info("suppliers: " + this.angularDataService.getUser().getUserData().suppliers.length);
            let suppliers = [...this.angularDataService.getUser().getUserData().suppliers];
            this.viewMonthlyResultsService.getDefaultResultsData(suppliers);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.supplierViewMonthListGenericName, this.dataGrid.getGridInstance());

        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.angularDataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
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
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.viewMonthlyResultsService.resultsFilters.supplierHeader = e.selectedRowsData[0].supplier;
                this.viewMonthlyResultsService.resultsFilters.supplierNameHeader = e.selectedRowsData[0].supplierName;
            }
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig['onContentReady'] = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let self1 = this;
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let dataGrid = this.dataGrid.getGridInstance();
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.viewMonthlyResultsService.supplierIndex = 0;
                e.component.selectRowsByIndexes([this.viewMonthlyResultsService.supplierIndex]);
            } else if (this.viewMonthlyResultsService.supplierIndex || this.viewMonthlyResultsService.supplierIndex >= 0) {
                e.component.selectRowsByIndexes([this.viewMonthlyResultsService.supplierIndex]);
                GridHelper.scrollToSelectedListRowStandard(dataGrid, this.viewMonthlyResultsService.currentlySelectedSupplierRow);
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
                    this.router.navigate([this.navigationService.getRouteForState('app.suppliermanagement.viewmonthlyresults.bysupplier')]));
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.viewMonthlyResultsService.currentlySelectedSupplierRow], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.viewMonthlyResultsService.currentlySelectedSupplierRow);
    }
}// Missing CommonModule export
