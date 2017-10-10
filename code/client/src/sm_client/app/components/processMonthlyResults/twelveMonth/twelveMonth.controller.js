'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class TwelveMonthController extends ProcessMonthlyResultsController {
    constructor(twelveMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, twelveMonthService, $state, $stateParams, $q, $scope);

        this.vari = this.dataService.returnLanguage();  
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.twelveMonthService = twelveMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        
    }
}

export default TwelveMonthController;