// LINT_TAG 4FB8E5A10DA2BAF93F5FFAE2ABACCC29AF9BD4EEF4E83C91EF7672453FC8158D
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class QualitativeController extends ProcessMonthlyResultsController {
    constructor(qualitativeService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, qualitativeService, $state, $stateParams, $q, $scope, $timeout);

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