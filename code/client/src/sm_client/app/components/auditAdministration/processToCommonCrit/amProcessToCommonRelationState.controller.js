// LINT_TAG AE691EC29BF25860D3F344B7F0DBF9A731F63C1278AC8F8B6F054D7DE55FD917
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from './amProcessToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to ProcessToCommmonRelationrController
//Place any required functionality for ProcessToCommmonRelation state in ProcessToCommmonRelationController, not here.
class ProcessToCommonRelationStateController extends ProcessToCommonRelationController {
    constructor ( dataService, amprocesstocommonrelationdomain, amprocesstocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'amprocesstocommonrelation', dataService, amprocesstocommonrelationdomain, amprocesstocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default ProcessToCommonRelationStateController;