// LINT_TAG C93D00C0C4638729B54959A23F333D07619D58E38E79C6F689549BA8A4782F71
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