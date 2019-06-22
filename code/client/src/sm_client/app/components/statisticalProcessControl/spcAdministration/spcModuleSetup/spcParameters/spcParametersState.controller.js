// LINT_TAG C8A550615449DDCDDFB9CD9F8F339C9EE5E8B7C901CBD87A8B47CCC44008ED73
'use strict';
import $log from 'hlog';
import SpcParametersController from './spcParameters.controller';

class SpcParametersStateController extends SpcParametersController{
      constructor(dataService, spcParametersDomain, spcParametersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('spcParameters', spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SpcParametersStateController;  