// LINT_TAG DCD1CE9BE0D3EE9660BC73F6EEAD878C7BB5493B080B28E1CB16AB29E2582EE0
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