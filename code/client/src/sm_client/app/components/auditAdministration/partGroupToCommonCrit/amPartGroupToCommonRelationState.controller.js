// LINT_TAG E721D7AD26CD037C7B71713366BDEF2A7F2D222A34B22C7C1D546BE956DB10B9
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from './amPartGroupToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to PartGroupToCommmonRelationrController
//Place any required functionality for PartGroupToCommmonRelation state in PartGroupToCommmonRelationController, not here.
class PartGroupToCommonRelationStateController extends PartGroupToCommonRelationController {
    constructor ( dataService, ampartgrouptocommonrelationdomain, ampartgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ampartgrouptocommonrelation', dataService, ampartgrouptocommonrelationdomain, ampartgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default PartGroupToCommonRelationStateController;