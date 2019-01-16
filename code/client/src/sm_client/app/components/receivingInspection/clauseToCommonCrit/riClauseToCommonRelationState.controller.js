// LINT_TAG 6C82596588ABC268D9C95331EA8E3D9EC6E6F737BC0DD4578FFE87F9DB3EB71F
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