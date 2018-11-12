// LINT_TAG 1287D40E1542CA9E6689BE17119D0DA95CD37B87690A54E66C069083805C2983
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