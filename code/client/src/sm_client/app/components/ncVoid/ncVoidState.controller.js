'use strict';
import $log from 'hlog';
import NcVoidController from './ncVoid.controller';

//This controller is used by the auditProcess directive.  It just passes the name to AuditProcessController
//Place any required functionality for AuditProcess state in AUditProcessController, not here. 
class NcVoidStateController extends NcVoidController{
      constructor(dataService, auditprocessdomain, auditprocessservice, $state, $stateParams, $q, $scope, $compiles, $timeout){
        super('ncVoid', dataService, ncvoiddomain, ncvoidservice, $state, $stateParams, $q, $scope, $compile, $timeout);
        $log.info("NcVoidStateController");
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default NcVoidStateController;