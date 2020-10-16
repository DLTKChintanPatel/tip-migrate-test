// LINT_TAG E4F3F581517F26E690919BFF0230C3D8D824AAE2DEE5145779A612AFDA7058D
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
