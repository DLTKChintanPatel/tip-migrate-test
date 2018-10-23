// LINT_TAG 939699D234A0491F881FC86A0B921F4F0B12D0D3D992B121883ADEAF9610EE24
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class TwelveMonthController extends ProcessMonthlyResultsController {
    constructor(twelveMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('twelveMonth', dataService, processmonthlyresultsdomain, twelveMonthService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();  
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.twelveMonthService = twelveMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
    }
}

export default TwelveMonthController;