// LINT_TAG DACD531FBC8AA2A45F4123726868ABB1D877FBF4E3A99FC17B5073CF65287F01
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller'

class RskTypeRelationsController extends RskTypeController {
    constructor(rskTypeRelationsService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelations", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.rskTypeRelationsService = rskTypeRelationsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default RskTypeRelationsController;