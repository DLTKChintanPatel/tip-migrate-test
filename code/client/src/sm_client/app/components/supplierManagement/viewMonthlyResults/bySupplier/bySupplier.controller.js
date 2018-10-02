// LINT_TAG 72834CA2CAAE5A42A126B7F8BFB3413F9A0BEDADB45B890D0966791C018E7F6E
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class BySupplierController extends ViewMonthlyResultsController{
    constructor(bySupplierService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(bySupplierService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.bySupplierService = bySupplierService;   
        this.vari = this.dataService.returnLanguage(); 
 
        this.gridContainer = "bySupplierGridView";
        this.viewMonthBySupGenericName = this.enums.SUPPLIER_VIEWMONTH_BYSUPPLIER_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;   

        this.displayMonth = '';
        this.displayYear = '';
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });          
                          
    }

    listGridConfig(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.bySupplierService.getSupplierGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);  
            e.component.selectRowsByIndexes(0)
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            if(e.selectedRowsData.length){
                this.displayYear = e.selectedRowsData[0].ratingYear; 
                this.displayMonth = e.selectedRowsData[0].ratingMonth; 
            } 
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.viewMonthBySupGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.viewMonthBySupGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }

    getQueryData(){
        this.bySupplierService.getMonthlyResultsData(); 
    }

    clearFields(){
        this.bySupplierService.resetMonthlyResultsDataFilters();
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default BySupplierController;
