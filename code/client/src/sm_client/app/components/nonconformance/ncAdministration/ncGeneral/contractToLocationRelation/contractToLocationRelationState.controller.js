// LINT_TAG 45652B95A9CED733EB9F26B21D40F44182C6F00891638502FE83E5E573AA7D1E
'use strict';
import $log from 'hlog';
import ContractToLocationRelationController from './contractToLocationRelation.controller';

class ContractToLocationRelationStateController extends ContractToLocationRelationController {
    constructor(dataService, contracttolocationrelationdomain, contracttolocationrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('contractToLocationRelation', dataService, contracttolocationrelationdomain, contracttolocationrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ContractToLocationRelationStateController;