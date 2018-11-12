// LINT_TAG 3A26B4D3BCAC8E6262E60B6D8B69A40E1ADEEB4E93410E74CF6A37292CAFD409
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