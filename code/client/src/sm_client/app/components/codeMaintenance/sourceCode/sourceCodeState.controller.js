// LINT_TAG 5EE66AEA2A23B2DC64877121FB9DE1D71CDB10FBA52654DAC4DAC18498F29F7B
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