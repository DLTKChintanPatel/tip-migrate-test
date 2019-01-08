// LINT_TAG 72CABBF7C2BEFAF70E60686492816170153C43BDD4091A029A3453A6463D4FE4
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from './complainthandling.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class ComplaintHandlingStateController extends ComplaintHandlingController{
      constructor(dataService, complainthandlingdomain,complainthandlingservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location){
        super('complainthandling', dataService, complainthandlingdomain,complainthandlingservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }   
    activate() {      
        super.activate();        
    }    
}

export default ComplaintHandlingStateController;