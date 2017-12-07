'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';


class SupplierGridViewController extends ViewMonthlyResultsController{
    constructor(supplierGridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(supplierGridViewService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.supplierGridViewService = supplierGridViewService;   
        this.vari = this.dataService.returnLanguage(); 
        this.fromName = $state.previousState.name;
        $log.info("previous state: " + this.fromName);
       
        this.gridContainer = "supplierGridViewGridView";
        this.supplierViewMonthListGenericName = this.enums.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;  
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        }); 

        $log.info("listLoaded: " + this.supplierGridViewService.listLoaded);
        if ( ! this.supplierGridViewService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.viewmonthlyresults") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.supplierGridViewService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
        }
        this.mapSource = new DevExpress.data.DataSource({
            store: this.supplierGridViewService.monthlyResultList,
            paginate: false
        });
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        let self = this;
        gridConfig['columns'] = this.supplierGridViewService.getSupplierGridViewColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e); 
            var dataGrid = getGridInstance(this.gridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource().sort();

            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            self.supplierGridViewService.sortedFilteredSupplierList = this.mapSource.store()._array;
            self.supplierGridViewService.multipleSuppliers =  self.supplierGridViewService.sortedFilteredSupplierList.length > 1;
            if (filter || sortOptions){
                    this.mapSource.load()
                    .done(function (items) {
                        self.supplierGridViewService.sortedFilteredSupplierList = items;
                        self.supplierGridViewService.multipleSuppliers =  self.supplierGridViewService.sortedFilteredSupplierList.length > 1;
                    });
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            if(e.selectedRowsData.length){
                this.supplierGridViewService.resultsFilters.supplierHeader = e.selectedRowsData[0].supplier; 
                this.supplierGridViewService.resultsFilters.supplierNameHeader = e.selectedRowsData[0].supplierName;  
              //  this.supplierGridViewService.resultsFilters.businessUnitHeader = e.selectedRowsData[0].businessUnit;  
                this.supplierGridViewService.getSelectedSupplierMonthlyResults(e.selectedRowsData[0].supplier);
                angular.element('#tabBySupplier').trigger('click');
                
            }
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierViewMonthListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierViewMonthListGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }
    
}

export default SupplierGridViewController;
