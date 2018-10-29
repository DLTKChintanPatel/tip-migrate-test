// LINT_TAG 8A119BE54FD99D694AEA00772526E1D1EB1009F146460D5B8B7CDA4310C4C80E
'use strict';
import $log from 'hlog';
import LoginIdController from './loginId.controller';

class LoginIdStateController extends LoginIdController{
      constructor(dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('loginid', dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default LoginIdStateController;