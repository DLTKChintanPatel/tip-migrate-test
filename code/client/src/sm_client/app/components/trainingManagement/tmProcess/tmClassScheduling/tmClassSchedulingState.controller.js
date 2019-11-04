// LINT_TAG 383B1ED363B25D1F78E5C4660A942E69EF14EB151183032B107EE37BE76AD99B
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from './tmClassScheduling.controller';

//This controller is used by the tmClassScheduling directive.  It just passes the name to TmClassSchedulingController
//Place any required functionality for tmClassScheduling state in TmClassSchedulingController, not here.
class TmClassSchedulingStateController extends TmClassSchedulingController {
    constructor(dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout) {
        super('tmclassscheduling', dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmClassSchedulingStateController;