// LINT_TAG D5DAA890BC5EADC5B0A37C81DB08C4273A4432DC4A1562CB1633D4F5AC1A822D
'use strict';
import $log from 'hlog';
import CommodityToCommonRelationController from './riClauseToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to CommodityToCommmonRelationrController
//Place any required functionality for CommodityToCommmonRelation state in CommodityToCommmonRelationController, not here.
class CommodityToCommonRelationStateController extends CommodityToCommonRelationController {
    constructor ( dataService, riclausetocommonrelationdomain, riclausetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'riclausetocommonrelation', dataService, riclausetocommonrelationdomain, riclausetocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default CommodityToCommonRelationStateController;