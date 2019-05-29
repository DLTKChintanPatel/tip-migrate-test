// LINT_TAG AA5436A3D072C7EA3D69EF46CE1501A47F0DE104AC913035410C9F68B92E7FC9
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