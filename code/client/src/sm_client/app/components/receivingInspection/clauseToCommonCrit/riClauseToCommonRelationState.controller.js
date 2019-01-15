// LINT_TAG C49A9BF0A49AB8E37C2734ABDE99CA87E2E4B88D9A57109F9C27A89C7F82D29C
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