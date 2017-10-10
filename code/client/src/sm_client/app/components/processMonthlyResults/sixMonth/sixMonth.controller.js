'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class SixMonthController extends ProcessMonthlyResultsController {
    constructor(sixMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, sixMonthService, $state, $stateParams, $q, $scope);

        this.vari = this.dataService.returnLanguage();  
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.sixMonthService = sixMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        
    }
}

export default SixMonthController;