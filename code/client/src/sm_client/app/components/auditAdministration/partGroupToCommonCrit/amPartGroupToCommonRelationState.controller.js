// LINT_TAG CB1762113FE085CC1C8A0669EE0602E8299D73118657F471C80D776C8FC52F41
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