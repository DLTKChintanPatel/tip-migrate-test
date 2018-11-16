// LINT_TAG D6854246D2EBA0C8C154A7121B1F09B78F2F82D44DC44CA44B240371DC2DF546
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ByPartNumberController extends ViewMonthlyResultsController{
    constructor(byPartNumberService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(byPartNumberService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.byPartNumberService = byPartNumberService;   
        this.vari = this.dataService.returnLanguage(); 
 
        this.gridContainer = "byPartNumberGridView";
        this.viewMonthByPartGenericName = this.enums.SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME;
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
        this.displayPartNumber = '';
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.byPartNumberService.getPartNumberGridColumns(this.vari[0]);
        gridConfig['height'] = 500;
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
                this.displayPartNumber = e.selectedRowsData[0].partNumber; 
            } 
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.viewMonthByPartGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.viewMonthByPartGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }

    getQueryData(){
        this.byPartNumberService.getMonthlyResultsData(); 
    }

    clearFields(){
        this.byPartNumberService.resetMonthlyResultsDataFilters();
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

export default ByPartNumberController;
