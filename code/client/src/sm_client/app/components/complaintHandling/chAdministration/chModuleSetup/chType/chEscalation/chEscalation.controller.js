// LINT_TAG 2AAC3878FA34B98142F5A2BC18E6498E9B8F514FA3B6F7920EBA9B5C5833DCEC
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';

class EscalationController extends ChTypeController {
    constructor(chEscalationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chEscalation", chTypeService, $state, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chEscalationService = chEscalationService;
        this.parentScope = $scope.$parent.$parent;
        //let self = this;
    }
}

export default EscalationController;