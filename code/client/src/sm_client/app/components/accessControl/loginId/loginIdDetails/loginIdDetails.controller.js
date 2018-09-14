// LINT_TAG D2D57F41104AACC7EF6B412DBB768223F3A8639CB2EAAE293B9DE0FFE90194C7
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class LoginIdDetailsController extends LoginIdController {
    constructor(loginIdDetailsService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdDetails', dataService, loginIdDomain, loginIdDetailsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.loginIdDetailsService = loginIdDetailsService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.loginIdCountryCodeListGridContainer = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER;
        this.loginIdCountryCodeListGenericName = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME;
        this.loginIdCountryCodeGridCanEdit = true;
        this.loadCountryCodeGridData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdDetails tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    loadCountryCodeGridData() {
        this.loginIdCountryCodeGridData = this.domain.loginIdCountryCodeGridData;
        this.loginIdCountryCodeGridConfig = this.getCountryCodeGridConfig(this);
    }

    getCountryCodeGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdDetailsService.getCountryCodeColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 245
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    countryCodeAuditTrail() {

    }

    createNewCountryCode() {

    }

    deleteCountryCode() {

    }

    saveCountryCodeData() {

    }

    cancelCountryCodeData() {

    }
  
}

export default LoginIdDetailsController;