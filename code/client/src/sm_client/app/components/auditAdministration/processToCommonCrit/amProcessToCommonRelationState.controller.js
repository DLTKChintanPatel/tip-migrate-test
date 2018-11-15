// LINT_TAG 64E97C6D4D504F6A96B0A99F6FABB821DD84F6BAA6D2ABA495EEF3D74154822F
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