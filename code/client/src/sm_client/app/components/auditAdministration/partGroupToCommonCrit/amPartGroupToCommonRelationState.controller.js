// LINT_TAG EE418A10EFD2FCA9FEAC4CDD4E7D671F8829F19DD414103FC862818B7169F5D4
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