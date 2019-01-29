// LINT_TAG A1807B98E0324E7823B816139BB93615B548FD0BAB469F9324E178BBE58014B
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from './tmPersonnelMaster.controller';

//This controller is used by the tmPersonnelMaster directive.  It just passes the name to TmPersonnelMasterController
//Place any required functionality for tmPersonnelMaster state in TmPersonnelMasterController, not here. 
class TmPersonnelMasterStateController extends TmPersonnelMasterController{
      constructor(dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $timeout){
        super('tmpersonnelmaster', dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default TmPersonnelMasterStateController;