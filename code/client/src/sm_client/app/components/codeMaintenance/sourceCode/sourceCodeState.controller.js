// LINT_TAG 2F337C70FDF8C1D494B0F4F8B6019BC85A5BEE0703E497A866104A70C9E2F8D8
'use strict';
import SourceCodeController from './sourceCode.controller'

class SourceCodeStateController extends SourceCodeController {
    constructor(dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $location, $timeout, sourceCodeService, messageDialogBoxService) {
        super('sourceCode', sourceCodeService, dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default SourceCodeStateController;