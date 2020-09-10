// LINT_TAG CD4475768C704D291F4CDDD9CF195DF7138080985F88E062A6BA6E93494F73AC
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from './riCommonCriteria.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here.
class RiCommonCriteriaStateController extends RiCommonCriteriaController {
    constructor(dataService, ricommoncriteriadomain, ricommoncriteriaservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ricommoncriteria', dataService, ricommoncriteriadomain, ricommoncriteriaservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiCommonCriteriaStateController;