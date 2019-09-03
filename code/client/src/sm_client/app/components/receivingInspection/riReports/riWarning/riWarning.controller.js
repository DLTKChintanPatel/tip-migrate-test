// LINT_TAG 5C85402A89751B67C3DEC32E72B27CF8D0935715840A57FE0588A2C11E603713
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
