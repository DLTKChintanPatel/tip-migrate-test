// LINT_TAG 587BE25DEE251F4775A876462E78B2D71B52051274183E2CC6038D36CAE564AA
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from './tmPersonnelMaster.controller';

//This controller is used by the tmPersonnelMaster directive.  It just passes the name to TmPersonnelMasterController
//Place any required functionality for tmPersonnelMaster state in TmPersonnelMasterController, not here.
class TmPersonnelMasterStateController extends TmPersonnelMasterController {
    constructor(dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('tmpersonnelmaster', dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService);

        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TmPersonnelMasterStateController;