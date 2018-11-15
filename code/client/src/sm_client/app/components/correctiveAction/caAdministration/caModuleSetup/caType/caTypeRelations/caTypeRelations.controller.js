// LINT_TAG E85CF68ACF9DA181A6D7B47403D3D70CB972BDA0EA8A64A486E5219F5022802E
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