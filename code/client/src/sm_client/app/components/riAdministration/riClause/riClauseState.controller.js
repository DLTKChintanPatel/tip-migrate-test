// LINT_TAG A91F899A043687D54637BF3A91F482E01ED478E4BBF50932CB9781B967D17C4A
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