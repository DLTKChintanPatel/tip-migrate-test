// LINT_TAG 6304A38C0C0E8DA4CA2250DABC618A53F1927AC244561D16A61BF978909E073F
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