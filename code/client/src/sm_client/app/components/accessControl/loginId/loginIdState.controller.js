'use strict';
import $log from 'hlog';
import LoginIdController from './loginId.controller';

class LoginIdStateController extends LoginIdController{
      constructor(dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout){
        super('loginid', dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default LoginIdStateController;