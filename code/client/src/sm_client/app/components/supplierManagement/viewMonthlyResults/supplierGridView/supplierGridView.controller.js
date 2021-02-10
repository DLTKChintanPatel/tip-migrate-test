// LINT_TAG A49423398EBC0AB1B8B5E9957B6FEB8C91B42B9A438120F84E076CBA72AD883F
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class SupplierGridViewController extends ViewMonthlyResultsController {
    constructor(supplierGridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(supplierGridViewService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.supplierGridViewService = supplierGridViewService;
        this.vari = this.dataService.returnLanguage();
        this.fromName = $state.previousState.name;
        $log.info("previous state: " + this.fromName);
        let self = this;
        this.gridContainer = "supplierGridViewGridView";
        this.supplierViewMonthListGenericName = this.enums.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });

        $log.info("listLoaded: " + this.supplierGridViewService.listLoaded);
        if ( !this.supplierGridViewService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.viewmonthlyresults") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.supplierGridViewService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.supplierGridViewService.monthlyResultList,
            "paginate": false
        });

        $scope.$on('SELECTED_SUPPLIER_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component

        gridConfig['columns'] = this.supplierGridViewService.getSupplierGridViewColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            if (e.selectedRowsData.length) {
                this.supplierGridViewService.resultsFilters.supplierHeader = e.selectedRowsData[0].supplier;
                this.supplierGridViewService.resultsFilters.supplierNameHeader = e.selectedRowsData[0].supplierName;
            }
        };
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let self1 = this;
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.gridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.supplierGridViewService.supplierIndex = 0;
                e.component.selectRowsByIndexes(this.supplierGridViewService.supplierIndex);
            } else if (this.supplierGridViewService.supplierIndex || this.supplierGridViewService.supplierIndex >= 0) {
                e.component.selectRowsByIndexes(this.supplierGridViewService.supplierIndex);
            }
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            self1.supplierGridViewService.sortedFilteredSupplierList = this.mapSource.store()._array;
            // self1.supplierGridViewService.multipleSuppliers =  self1.supplierGridViewService.sortedFilteredSupplierList.length > 0;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        self1.supplierGridViewService.sortedFilteredSupplierList = items;
                        // self1.supplierGridViewService.multipleSuppliers =  self1.supplierGridViewService.sortedFilteredSupplierList.length > 0;
                    });
            }
        };

        gridConfig['onRowClick'] = (e) =>{
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.supplierGridViewService.getSelectedSupplierMonthlyResults(e.data.supplier);
                    this.$state.go('app.suppliermanagement.viewmonthlyresults.bysupplier');
                } else {
                    this.supplierGridViewService.resultsFilters.supplierHeader = e.data.supplier;
                    this.supplierGridViewService.resultsFilters.supplierNameHeader = e.data.supplierName;
                }
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierViewMonthListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierViewMonthListGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.supplierGridViewService.currentlySelectedSupplierRow, false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

export default SupplierGridViewController;
