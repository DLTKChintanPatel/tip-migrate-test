// LINT_TAG 80DCD6174E0697968B5FA52265A23E94F30C91928C2B8309149903EEA7B8D522
'use strict';
import TmReportsController from './tmReports.controller';

class TmReportsStateController extends TmReportsController {
    constructor(dataService, tmreportsdomain, tmreportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super('ncReports', dataService, tmreportsdomain, tmreportsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default TmReportsStateController;
