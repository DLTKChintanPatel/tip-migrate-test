// LINT_TAG 54E6BC7DB61E83DD6F232D5853B96DF10F7FCF4F92013C6508E791A42EBB24DF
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