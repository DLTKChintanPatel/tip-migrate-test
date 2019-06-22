// LINT_TAG 6BE4E9B5C5E7D0FCDAA52D24F09C2D7E569D4EE36BE0C404BBA3788F3EB827EA
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ByCommodityCodeController extends ViewMonthlyResultsController{
    constructor(byCommodityCodeService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(byCommodityCodeService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.byCommodityCodeService = byCommodityCodeService;   
        this.vari = this.dataService.returnLanguage(); 
 
        this.gridContainer = "byCommodityCodeGridView";
        this.viewMonthCommodityGenericName = this.enums.SUPPLIER_VIEWMONTH_BYCOMMODITY_GENERIC_NAME;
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
        this.displayCommodityCode = '';
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.byCommodityCodeService.getCommodityNumberGridColumns(this.vari[0]);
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
                this.displayCommodityCode = e.selectedRowsData[0].commodity; 
            } 
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.viewMonthCommodityGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.viewMonthCommodityGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }

    getQueryData(){
        this.byCommodityCodeService.getMonthlyResultsData(); 
    }

    clearFields(){
        this.byCommodityCodeService.resetMonthlyResultsDataFilters();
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

export default ByCommodityCodeController;
