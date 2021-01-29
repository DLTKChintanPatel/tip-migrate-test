// LINT_TAG E41D96B4181FE9768C34805F113B5E833691838C7ACAAD531170918557CAE741
'use strict';
import $log from 'hlog';
import IpMasterRelationController from './ipMasterRelation.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class IpMasterRelationStateController extends IpMasterRelationController{
      constructor(dataService, ipmasterrelationdomain, ipmasterrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('ipmasterrelation', dataService, ipmasterrelationdomain, ipmasterrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default IpMasterRelationStateController;