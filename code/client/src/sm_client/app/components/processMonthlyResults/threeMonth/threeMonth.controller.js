// LINT_TAG CB7C05FE8C5E4A7C4716E69F02B02EB2E9694473B501F2626E149B917B837CE0
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class ThreeMonthController extends ProcessMonthlyResultsController {
    constructor(threeMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, threeMonthService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();  
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        
        this.domain = processmonthlyresultsdomain;
        this.threeMonthService = threeMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
    }
}

export default ThreeMonthController;