// LINT_TAG 96B9DD1E400140695475B76BB69B973C64496D4197555E837F20AD1BCD329BE7
'use strict';
import $log from 'hlog';
import IpTypeParamsController from './ipTypeParams.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class IpTypeParamsStateController extends IpTypeParamsController{
      constructor(dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('iptypeparams', dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default IpTypeParamsStateController;