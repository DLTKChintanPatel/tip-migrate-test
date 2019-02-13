// LINT_TAG F9BFBEE38F04404F3C4AC31CAD2BAD5EE4B5F403F3D2FB18AE2360558543DC95
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class EscalationController extends ChTypeController {
    constructor(chEscalationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chEscalation", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chEscalationService = chEscalationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default EscalationController;