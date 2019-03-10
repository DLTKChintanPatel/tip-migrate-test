// LINT_TAG 249DFCD1447951D6E8A5A5794F7A099D13932E95D6C9BC41ECB6FAA39545C8F8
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
