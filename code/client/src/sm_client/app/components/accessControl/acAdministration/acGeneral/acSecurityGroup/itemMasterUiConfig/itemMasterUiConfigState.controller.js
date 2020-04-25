// LINT_TAG 7535A8D7917E140F6430B6BEA8AFBA591D2BBE3483EB81EA10F8B782F78B7D8
'use strict';
import $log from 'hlog';
import ItemMasterUiConfigController from './itemMasterUiConfig.controller';

//Place any required functionality for itemMasterUiConfig state in ItemMasterUiSetupController, not here.
class ItemMasterUiConfigStateController extends ItemMasterUiConfigController {
    constructor( dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, itemmasteruiconfigdomain /* , itemmasteruiconfigservice */ ) {
        super( 'itemmasteruiconfig', dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, itemmasteruiconfigdomain /* , itemmasteruiconfigservice */ );
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ItemMasterUiConfigStateController;