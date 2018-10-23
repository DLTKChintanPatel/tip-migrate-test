// LINT_TAG FCB3C76A76D895CEFA7D1C135AF25AB53EC6C611C3440D26194496BFF60F7636
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseCountryCodeRelController extends ExportLicenseController {
    constructor(exportLicenseCountryCodeRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicenseCountryCodeRel', dataService, exportlicensedomain, exportLicenseCountryCodeRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseCountryCodeRelService = exportLicenseCountryCodeRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseCountryCodeRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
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

export default ExportLicenseCountryCodeRelController;
