// LINT_TAG E67D0C01CB99F392D16530396893AE12985238356997E9015EF230B7AB33C56C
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