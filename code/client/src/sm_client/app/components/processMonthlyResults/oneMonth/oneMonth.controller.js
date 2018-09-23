// LINT_TAG CC1BE95D465175FB30FA89F186479E5F072A9D8DF21206F3E9E822232C88BC47
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class OneMonthController extends ProcessMonthlyResultsController {
    constructor(oneMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, oneMonthService, $state, $stateParams, $q, $scope, $timeout);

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