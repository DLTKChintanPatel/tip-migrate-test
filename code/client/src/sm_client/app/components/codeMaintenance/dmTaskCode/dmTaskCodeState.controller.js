// LINT_TAG 7FA0E9A80870B341D164B37ECB5F445F75A8912FA5FEE44CBD4CA906B5A7B094
'use strict';
import $log from 'hlog';
import DMTaskCodeController from './dmTaskCode.controller';

class DMTaskCodeStateController extends DMTaskCodeController{
    constructor(dataService, dmTaskCodeDomain, dmTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('dmTaskCode', dataService, dmTaskCodeDomain, dmTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DMTaskCodeStateController;