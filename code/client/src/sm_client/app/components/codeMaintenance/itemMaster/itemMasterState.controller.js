// LINT_TAG 3B432B079A76EC5FEEDA942D745E0210996682F74239D60275183FCF7DD01D6A
'use strict';
import $log from 'hlog';
import ItemMasterController from './itemMaster.controller';

//This controller is used by the itemMaster directive.  It just passes the name to itemMasterController
//Place any required functionality for itemMaster state in documentViewerController, not here.
class ItemMasterStateController extends ItemMasterController {
    constructor(dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('itemmaster', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ItemMasterStateController;