// LINT_TAG DACD531FBC8AA2A45F4123726868ABB1D877FBF4E3A99FC17B5073CF65287F01
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class CaTypeRelationsController extends CaTypeController {
    constructor(caTypeRelationsService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caTypeRelations", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caTypeRelationsService = caTypeRelationsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default CaTypeRelationsController;