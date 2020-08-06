// LINT_TAG 733744AEC3FF75FC3F4E6CDFCDFA52101D24B1B039316B11402AEEDF18100DB7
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