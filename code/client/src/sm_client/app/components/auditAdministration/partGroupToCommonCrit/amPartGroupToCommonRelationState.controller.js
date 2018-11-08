// LINT_TAG 6D3D24F135A19F179EBDB5EC80357B24A3097A26ABB643F6B68159453DC78D06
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