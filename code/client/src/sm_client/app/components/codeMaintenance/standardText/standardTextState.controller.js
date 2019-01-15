// LINT_TAG 3EBA10ACEE11C075B030F65FEA1881DD8B34009406759CE210B94200EF06B977
'use strict';
import StandardTextController from './standardText.controller'

class StandardTextStateController extends StandardTextController {
    constructor(dataService, $state, standardTextDomain, $stateParams, $q, $scope, $location, $timeout, standardTextService, messageDialogBoxService) {
        super('standardText', standardTextService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default StandardTextStateController;