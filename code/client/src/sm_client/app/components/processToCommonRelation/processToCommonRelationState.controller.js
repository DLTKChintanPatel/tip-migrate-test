'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from './processToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to ProcessToCommmonRelationrController
//Place any required functionality for ProcessToCommmonRelation state in ProcessToCommmonRelationController, not here.
class ProcessToCommonRelationStateController extends ProcessToCommonRelationController {
    constructor ( dataService, processtocommonrelationdomain, processtocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'processtocommonrelation', dataService, processtocommonrelationdomain, processtocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default ProcessToCommonRelationStateController;