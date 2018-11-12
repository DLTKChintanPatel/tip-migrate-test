// LINT_TAG FF1D8F34F1582DFA6855842604C892992986F657811B5A4A6005C8503596956C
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