'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class PmrCorrectiveActionController extends ProcessMonthlyResultsController {
    constructor(pmrCorrectiveActionService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, pmrCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        }); 

        this.domain = processmonthlyresultsdomain;
        this.pmrCorrectiveActionService = pmrCorrectiveActionService;
        this.gridContainer = 'gridContainer';
        this.pmrCorrectiveActionGenericName = this.enums.SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME;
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
        gridConfig['columns'] = this.pmrCorrectiveActionService.getPmrCorrectiveActionGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.pmrCorrectiveActionGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.pmrCorrectiveActionGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;   
    }
}

export default PmrCorrectiveActionController;