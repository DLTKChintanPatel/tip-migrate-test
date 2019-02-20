// LINT_TAG FCE4E7AA7AF1B82876E382EADBCF0D5DB9E5D9A26A197E42B7B418D0D8CAE978
'use strict';
import $log from 'hlog';
import configurationInterfaceController from './configurationInterface.controller';

class configurationInterfaceStateController extends configurationInterfaceController{
      constructor(dataService, configurationInterfacedomain,configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('configurationInterfaceController', dataService, configurationInterfacedomain,configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default configurationInterfaceStateController;