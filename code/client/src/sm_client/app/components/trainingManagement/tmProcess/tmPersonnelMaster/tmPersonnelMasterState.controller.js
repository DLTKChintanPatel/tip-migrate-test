// LINT_TAG CE9E5C480644B0B2BCF41E93451BD062036102D0963853A55B8B0F94A83446EE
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