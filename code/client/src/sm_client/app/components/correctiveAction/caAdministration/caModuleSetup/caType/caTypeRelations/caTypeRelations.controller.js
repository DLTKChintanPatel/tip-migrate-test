// LINT_TAG ACA0365CCD24C1A3ED7A3FA2643E2CACC4CA23F93B0B2EE35773649A11ACDF1C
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