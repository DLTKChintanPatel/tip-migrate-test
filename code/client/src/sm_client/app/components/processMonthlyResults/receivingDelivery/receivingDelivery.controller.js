'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class ReceivingDeliveryController extends ProcessMonthlyResultsController {
    constructor(receivingDeliveryService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, $state, $stateParams, $q, $scope);

        this.receivingDeliveryService = receivingDeliveryService;
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = this.listGridConfig();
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
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receivingDeliveryService.getReceivingDeliveryGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        return gridConfig;   
    }
}

export default ReceivingDeliveryController;