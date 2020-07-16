// LINT_TAG 24124ABD505F8DCD1B042B979A460486000C79BF8ECF6D486AE56E6FA1D2B623
'use strict';
import ChReportsController from './chReports.controller';

class ChReportsStateController extends ChReportsController {
    constructor(dataService, chreportsdomain, chreportsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('chReports', dataService, chreportsdomain, chreportsservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ChReportsStateController;
