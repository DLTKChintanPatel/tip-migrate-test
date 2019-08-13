// LINT_TAG 5D076AF8E2AFE7C76D35B3B197C35AC9A59B613DF0DB4BD41B3FB83BDC9503DF
'use strict';
import $log from 'hlog';
import MotdController from './motd.controller';

class MotdStateController extends MotdController {
    constructor (dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super("motd", motdService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);

        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info("MotdStateController activate");
        super.activate();
    }
}

export default MotdStateController;