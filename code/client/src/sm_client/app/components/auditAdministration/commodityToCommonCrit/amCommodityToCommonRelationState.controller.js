// LINT_TAG 6D44CF44E1B6B84799A6E496DFD8842E536E0BB66531A745C50C58675C215E00
'use strict';
import $log from 'hlog';
import CommodityToCommonRelationController from './amCommodityToCommonRelation.controller';

//This controller is used by the documentViewer directive.  It just passes the name to CommodityToCommmonRelationrController
//Place any required functionality for CommodityToCommmonRelation state in CommodityToCommmonRelationController, not here.
class CommodityToCommonRelationStateController extends CommodityToCommonRelationController {
    constructor ( dataService, amcommoditytocommonrelationdomain, amcommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'amcommoditytocommonrelation', dataService, amcommoditytocommonrelationdomain, amcommoditytocommonrelationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        super.activate();
    }
}

export default CommodityToCommonRelationStateController;