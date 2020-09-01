// LINT_TAG 8BD76A6BEEF82FE8F7959AF06027055CF916495391BF9AE88685F26E2CC36F1D
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from './tmPersonnelMaster.controller';

//This controller is used by the tmPersonnelMaster directive.  It just passes the name to TmPersonnelMasterController
//Place any required functionality for tmPersonnelMaster state in TmPersonnelMasterController, not here.
class TmPersonnelMasterStateController extends TmPersonnelMasterController {
    constructor(dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService) {
        super('tmpersonnelmaster', dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $compile, $timeout,  $location, messageDialogBoxService);

        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmPersonnelMasterStateController;
