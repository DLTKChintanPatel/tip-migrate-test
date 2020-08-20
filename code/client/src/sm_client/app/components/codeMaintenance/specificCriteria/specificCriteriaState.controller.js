// LINT_TAG 5369E31E8D60F95BEC5C1EDB875EBFE681AD7399543969FAD535F395D995066
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from './specificCriteria.controller';

//This controller is used by the specificCriteria directive.  It just passes the name to specificCriteriaController
//Place any required functionality for specificCriteria state in documentViewerController, not here.
class SpecificCriteriaStateController extends SpecificCriteriaController {
    constructor(dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super('specificcriteria', dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }
    activate() {
        super.activate();
    }
}

export default SpecificCriteriaStateController;