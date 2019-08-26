// LINT_TAG 4F84B34E1E59B738830E583CE840622869E37F456B7398F71938934BFDC52817
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class RiWarningController extends ComponentController {
    constructor(name, dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, $timeout);
        this.domain = riWarningDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.riWarningService = riWarningService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('tip:logout', () => {
            $log.info("riClauseToCommon tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }
}

export default RiWarningController;
