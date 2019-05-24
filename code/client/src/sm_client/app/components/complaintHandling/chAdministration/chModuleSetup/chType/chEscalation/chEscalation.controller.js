// LINT_TAG 4EBFCD982B034D8128D49DAA7ED947B196A60D68978EE0A858C2801F9F948D52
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