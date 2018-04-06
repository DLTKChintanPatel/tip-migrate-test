'use strict';
import $log from 'hlog';
import OperationCodeController from './operationCode.controller';

class OperationCodeStateController extends OperationCodeController{
      constructor(dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope, $timeout){
        super('operationcode', dataService, operationcodedomain,operationcodeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   

    activate() {      
        super.activate();        
    }    
}

export default OperationCodeStateController;