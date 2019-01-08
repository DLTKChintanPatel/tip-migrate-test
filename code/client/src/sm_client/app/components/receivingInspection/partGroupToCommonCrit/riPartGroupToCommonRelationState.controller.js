// LINT_TAG 1ECA7ACF0AA6FC8C8763808301434962252D373473AF013451173759E6F54830
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from './riPartGroupToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to PartGroupToCommmonRelationrController
//Place any required functionality for PartGroupToCommmonRelation state in PartGroupToCommmonRelationController, not here.
class PartGroupToCommonRelationStateController extends PartGroupToCommonRelationController {
    constructor ( dataService, ripartgrouptocommonrelationdomain, ripartgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ripartgrouptocommonrelation', dataService, ripartgrouptocommonrelationdomain, ripartgrouptocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default PartGroupToCommonRelationStateController;