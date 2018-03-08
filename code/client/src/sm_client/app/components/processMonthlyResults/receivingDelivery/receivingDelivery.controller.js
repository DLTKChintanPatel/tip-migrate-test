'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class ReceivingDeliveryController extends ProcessMonthlyResultsController {
    constructor(receivingDeliveryService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, receivingDeliveryService, $state, $stateParams, $q, $scope, $timeout);
        
        this.vari = this.dataService.returnLanguage();  
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });  

        this.receivingDeliveryService = receivingDeliveryService;
        this.domain = processmonthlyresultsdomain;
        this.gridContainer = 'gridContainer';
        this.receivingDeliveryGenericName = this.enums.SUPPLIER_PMR_DELIVERY_GENERIC_NAME;
        this.gridInstance = null;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        if (this.vari) {
            this.gridConfigEarlyLate = this.listGridConfigEarlyLate(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfigEarlyLate = self.listGridConfigEarlyLate(self.vari);
            });
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        this.activate(self);        
        this.gridCanEdit = false;
        this.isRecordViewOnly = true;
        
        this.sortableOptions={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry = self.adminDrawerElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.applyMenuItemAccess(this);
        this.fromState = $state.previousState.url;
        if(this.fromState == "/smratinghistory" && $stateParams){
            super.clickCalculate($stateParams);
        }
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receivingDeliveryService.getReceivingDeliveryGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.receivingDeliveryGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.receivingDeliveryGenericName, this.gridConfigList, this.vari[0]);        
        return gridConfig;   
    }
    listGridConfigEarlyLate(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receivingDeliveryService.getEarlyLateGridColumns(this.vari[0]);
        //gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        delete gridConfig['export']; 
        delete gridConfig['columnChooser']; 
        return gridConfig;   
    }

}

export default ReceivingDeliveryController;