'use strict';
import $log from 'hlog';
import IpCommodityToCommonRelationController from './ipCommodityToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to OperationToCommmonRelationrController
//Place any required functionality for OperationToCommmonRelation state in OperationToCommmonRelationController, not here. 
class IpCommodityToCommonRelationStateController extends IpCommodityToCommonRelationController{
      constructor(dataService, ipcommoditytocommonrelationdomain, ipcommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('ipcommoditytocommonrelation', dataService, ipcommoditytocommonrelationdomain, ipcommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();
    }
}

export default IpCommodityToCommonRelationStateController;