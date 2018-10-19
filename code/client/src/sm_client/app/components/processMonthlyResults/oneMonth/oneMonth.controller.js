// LINT_TAG 11B2A342C171E9D92CA235CA56C8C8D472ADADE9C994F8A1A461939B096429DA
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class OneMonthController extends ProcessMonthlyResultsController {
    constructor(oneMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('oneMonth', dataService, processmonthlyresultsdomain, oneMonthService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        let self = this;  
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.oneMonthService = oneMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
    }
}

export default OneMonthController;