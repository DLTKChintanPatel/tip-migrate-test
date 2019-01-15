// LINT_TAG C96748E0D18A3FC02C3C655B967933D01863BB355B6C1F24932220FCE955A0FA
'use strict';
import $log from 'hlog';
import ClauseToCommonRelationController from './riClauseToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to ClauseToCommmonRelationrController
//Place any required functionality for ClauseToCommmonRelation state in ClauseToCommmonRelationController, not here.
class ClauseToCommonRelationStateController extends ClauseToCommonRelationController {
    constructor ( dataService, riclausetocommonrelationdomain, riclausetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'riclausetocommonrelation', dataService, riclausetocommonrelationdomain, riclausetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default ClauseToCommonRelationStateController;