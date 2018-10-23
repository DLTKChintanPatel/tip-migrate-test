// LINT_TAG 73B019148013CEC36A54E9068C6778E9DDECB21CDA5072CA89F5BA6CCC5AC73C
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicensePartNumberRelController extends ExportLicenseController {
    constructor(exportLicensePartNumberRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicensePartNumberRel', dataService, exportlicensedomain, exportLicensePartNumberRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicensePartNumberRelService = exportLicensePartNumberRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicensePartNumberRel tip:logout");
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

export default ExportLicensePartNumberRelController;
