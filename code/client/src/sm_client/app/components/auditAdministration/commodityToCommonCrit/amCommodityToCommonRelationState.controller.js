// LINT_TAG 566D677EE1440E40F9E9EC48B324C1B7879926F873D802577BFAFD5BF4B26551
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