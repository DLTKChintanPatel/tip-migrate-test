// LINT_TAG 1277F6B548BFCAADE832108CA140D5C6386FB963D40B98B4D99D2D858BEBF905
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';

class RskTypeRelationsController extends RskTypeController {
    constructor(rskTypeRelationsService, dataService, $state, rskTypeDomain, $q, $scope,  $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelations", rskTypeService, dataService, $state, rskTypeDomain,  $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.rskTypeRelationsService = rskTypeRelationsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default RskTypeRelationsController;