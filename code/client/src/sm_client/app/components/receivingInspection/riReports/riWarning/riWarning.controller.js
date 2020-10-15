// LINT_TAG 6198C96AD20C91A6A334F236CBE913D3CFEF6246CF341FED112F771A858FE55F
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
        this.domain.accessType = this.dataService.getUser().getUserData().menuAccessMap.RIfrmRiWarning36.accessType;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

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
