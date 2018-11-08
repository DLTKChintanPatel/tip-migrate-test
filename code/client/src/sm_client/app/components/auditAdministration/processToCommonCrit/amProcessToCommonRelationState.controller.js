// LINT_TAG 4DC633C1C2175B07EA547C675147D6149993860F51980068F7D6CA627DDA3F65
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