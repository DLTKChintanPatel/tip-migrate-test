// LINT_TAG 4EA14720C5265CEAE57718C13C23F1EFB008B0D7C1F6A9E7CA8C3EBA1F273E54
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseQueryController extends ExportLicenseController {
    constructor(exportLicenseQueryService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicenseQuery', dataService, exportlicensedomain, exportLicenseQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.exportLicenseQueryService = exportLicenseQueryService;
        this.exportLicenseService = exportlicenseservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        super.activate();
        this.domain = exportlicensedomain;
        this.domain.clear();
        this.domain.exportLicenseListGridData = null;
        this.warningMessage = ""
        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseQuery tip:logout");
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

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }


    performQuery(){
        $log.info( 'queryData' );
        let params = {
            exportLicense: this.domain.queryData.exportLicense,
            exportLicenseDesc: this.domain.queryData.exportLicenseDesc,
            exportAgency: this.domain.queryData.exportAgency,
            exportDestCountry: this.domain.queryData.exportDestCountry,
            exportDatePrepared: this.domain.queryData.exportDatePrepared,
            exportDateValid: this.domain.queryData.exportDateValid,
            exportType: this.domain.queryData.exportType,
            pmddtcCode: this.domain.queryData.pmddtcCode,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getExportLicenseQueryResult( params )
            .then( data => {
                $log.info( 'getExportLicenseQueryResult: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningModal').modal('show');
                } else {
                    this.domain.exportLicenseListGridData =  data.data.exportLicenseList;
                    this.navToListTab();
                }
            } );
    } 
  
}

export default ExportLicenseQueryController;
