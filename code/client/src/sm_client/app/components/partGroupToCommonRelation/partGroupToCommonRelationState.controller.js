'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from './partGroupToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to PartGroupToCommmonRelationrController
//Place any required functionality for PartGroupToCommmonRelation state in PartGroupToCommmonRelationController, not here. 
class PartGroupToCommonRelationStateController extends PartGroupToCommonRelationController{
      constructor(dataService, partgrouptocommonrelationdomain, partgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('partgrouptocommonrelation', dataService, partgrouptocommonrelationdomain, partgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();
    }
}

export default PartGroupToCommonRelationStateController;