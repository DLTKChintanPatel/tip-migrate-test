// LINT_TAG 46CACE9F7543A8FCD50A61F92CF96FCEE88D2E9D38B999C2FEBDE315737CAE2E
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
