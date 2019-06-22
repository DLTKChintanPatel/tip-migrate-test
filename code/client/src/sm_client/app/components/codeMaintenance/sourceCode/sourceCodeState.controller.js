// LINT_TAG AF26C80EE68B7E0FC3EC6C35745A749479A8944EF73AB21040028555BF48FC01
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