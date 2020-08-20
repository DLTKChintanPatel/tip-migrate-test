// LINT_TAG FDB15307A5A346C39A60E86C89A22C055628E8A3F062C2C91F762997FCF1BA7C
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from './tmClassScheduling.controller';

//This controller is used by the tmClassScheduling directive.  It just passes the name to TmClassSchedulingController
//Place any required functionality for tmClassScheduling state in TmClassSchedulingController, not here.
class TmClassSchedulingStateController extends TmClassSchedulingController {
    constructor(dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super('tmclassscheduling', dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmClassSchedulingStateController;