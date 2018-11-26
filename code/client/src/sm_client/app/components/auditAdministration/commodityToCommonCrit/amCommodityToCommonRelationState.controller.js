// LINT_TAG 3AF8C1816153BCA56F32591092FFCD983FFEA37ABE7433C35875D0DB9B4F8A7F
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