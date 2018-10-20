// LINT_TAG D9F10290DD40FF9BE51C487DAB59B3E5F1743011046988CCC49E8CFF05106BF2
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class SixMonthController extends ProcessMonthlyResultsController {
    constructor(sixMonthService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('sixMonth', dataService, processmonthlyresultsdomain, sixMonthService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.sixMonthService = sixMonthService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
    }
}

export default SixMonthController;