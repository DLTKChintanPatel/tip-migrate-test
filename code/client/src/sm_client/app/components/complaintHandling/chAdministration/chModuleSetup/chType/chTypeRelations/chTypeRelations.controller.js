// LINT_TAG 38C15D139368AD1038CCF17FEAA8D6B4BF186D78FA00345804AE9C3A46E60246
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChTypeRelationsController extends ChTypeController {
    constructor(chTypeRelationsService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeRelations", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chTypeRelationsService = chTypeRelationsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ChTypeRelationsController;