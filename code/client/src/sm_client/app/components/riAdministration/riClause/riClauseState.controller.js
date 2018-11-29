// LINT_TAG B974098222242730391576A28D695A1DEF26EF128AB14C797B8F3E04E9C4A09B
'use strict';
import RiClauseController from './riClause.controller'

class RiClauseStateController extends RiClauseController {
    constructor(dataService, $state, riClauseDomain, $stateParams, $q, $scope, $location, $timeout, riClauseService, messageDialogBoxService) {
        super('riClause', riClauseService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiClauseStateController;