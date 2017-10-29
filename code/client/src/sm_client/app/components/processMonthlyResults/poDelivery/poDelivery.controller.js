'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class PODeliveryController extends ProcessMonthlyResultsController {
    constructor(poDeliveryService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, poDeliveryService, $state, $stateParams, $q, $scope, $timeout);
        
        this.vari = this.dataService.returnLanguage();  
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });  

        this.poDeliveryService = poDeliveryService;
        this.domain = processmonthlyresultsdomain;
        this.gridContainer = 'gridContainer';
        this.poDeliveryGenericName = this.enums.SUPPLIER_PMR_PODELIVERY_GENERIC_NAME;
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
        this.qyeryButton =(this.userData.restrictSupplier == null? true:false);
        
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
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.poDeliveryService.getPODeliveryGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.poDeliveryGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.poDeliveryGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;   
    }
    listGridConfigEarlyLate(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.poDeliveryService.getEarlyLateGridColumns(this.vari[0]);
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

export default PODeliveryController;