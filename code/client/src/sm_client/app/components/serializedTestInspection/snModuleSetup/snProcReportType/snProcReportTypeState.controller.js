// LINT_TAG A1A9CDA7A2D606FF43F00311174BE118572869DB8440D882AC268E3476FCE9A9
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
