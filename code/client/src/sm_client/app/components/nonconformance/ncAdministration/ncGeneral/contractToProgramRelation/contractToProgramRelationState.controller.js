// LINT_TAG 4B82D970D07557A39D775E7B81A467E988B5302B339B8AC9AAD49A3AFBAF0720
'use strict';
import $log from 'hlog';
import ContractToProgramRelationController from './contractToProgramRelation.controller';

class ContractToProgramRelationStateController extends ContractToProgramRelationController {
    constructor(dataService, contracttoprogramrelationdomain, contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('contractToProgramRelation', dataService, contracttoprogramrelationdomain, contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ContractToProgramRelationStateController;