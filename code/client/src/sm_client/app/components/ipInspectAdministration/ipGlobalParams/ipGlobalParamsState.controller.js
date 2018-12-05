// LINT_TAG 1E6527CAAF22FFF794460D9243ADC7FABC7B22B725721554F55712CF6E0ED59F
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from './ipGlobalParams.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class IpGlobalParamsStateController extends IpGlobalParamsController{
      constructor(dataService, ipglobalparamsdomain, ipglobalparamsservice, $state, $stateParams, $q, $scope, $timeout){
        super('ipglobalparams', dataService, ipglobalparamsdomain, ipglobalparamsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default IpGlobalParamsStateController;