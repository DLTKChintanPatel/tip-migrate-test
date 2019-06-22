// LINT_TAG F2CCFDDFAE9382FF8724C885D44B0F57040E93C15A834481059AEA83D031DC06
'use strict';
import $log from 'hlog';
import CommodityToCommonRelationController from './riCommodityToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to CommodityToCommmonRelationrController
//Place any required functionality for CommodityToCommmonRelation state in CommodityToCommmonRelationController, not here.
class CommodityToCommonRelationStateController extends CommodityToCommonRelationController {
    constructor ( dataService, ricommoditytocommonrelationdomain, ricommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ricommoditytocommonrelation', dataService, ricommoditytocommonrelationdomain, ricommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default CommodityToCommonRelationStateController;