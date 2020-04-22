// LINT_TAG 1B7B57ACA3EA87EE37661F9C7C1F674E119541B46D75EBAE31FE7EB5D46757D7
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../../components.controller';

//Place any required functionality for itemMasterUiConfig state in ItemMasterUiSetupController, not here.
class ItemMasterUiSetupStateController extends ComponentController {
    constructor(dataService, itemmasteruiconfigdomain, itemmasteruiconfigservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('itemmasteruiconfig', dataService, itemmasteruiconfigdomain, itemmasteruiconfigservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ItemMasterUiSetupStateController;