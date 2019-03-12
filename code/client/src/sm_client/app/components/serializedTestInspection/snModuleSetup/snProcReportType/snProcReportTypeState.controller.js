// LINT_TAG DAB5E8214B54B5EBC619F4DF19449350704C9A4D085A001F34915A333F91518F
'use strict';
import $log from 'hlog';
import SnProcReportTypeController from './snProcReportType.controller';

class SnProcReportTypeStateController extends SnProcReportTypeController{
      constructor(dataService, snprocreporttypedomain, snprocreporttypeservice, $state, $stateParams, $q, $scope){
        super('viewDpmResults', dataService, snprocreporttypedomain, snprocreporttypeservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    
    activate() {
        super.activate();        
    }    
}

export default SnProcReportTypeStateController;
