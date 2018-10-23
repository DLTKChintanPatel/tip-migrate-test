// LINT_TAG 5B23467686C37EE406FF4021D6D888928A3E987E4EA3BE92267B20A2E3D6ACDC
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class QualitativeController extends ProcessMonthlyResultsController {
    constructor(qualitativeService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('qualitative', dataService, processmonthlyresultsdomain, qualitativeService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        
        this.domain = processmonthlyresultsdomain;
        this.qualitativeService = qualitativeService;
      
        this.userData = this.dataService.getUser().getUserData();
        
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
    }
}

export default QualitativeController;