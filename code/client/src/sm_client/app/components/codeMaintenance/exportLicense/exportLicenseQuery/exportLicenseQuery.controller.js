// LINT_TAG 96B0BD3198B5DE0E62487CDE112B0C2316DF87369DD2B3AFF1577BF0740829E2
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseQueryController extends ExportLicenseController {
    constructor(exportLicenseQueryService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, messageDialogBoxService) {
        super('exportLicenseQuery', dataService, exportlicensedomain, exportLicenseQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.exportLicenseQueryService = exportLicenseQueryService;
        this.exportLicenseService = exportlicenseservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        super.activate();
        this.domain = exportlicensedomain;
        if (!$state.previousState.name.includes("app.exportlicense")) {
            this.domain.clear();
        }
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.warningMessage = "";
        let self1 = this;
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

        this.clearQuery();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {};
        this.domain.queryData.exportDatePreparedFrom = null;
        this.domain.queryData.exportDatePreparedTo  = null;
        this.domain.queryData.exportDateValidTo  = null;
        this.domain.queryData.exportDateValidFrom = null;
        this.domain.queryData.exportType = "A";
        this.domain.queryData.includeChildBU = false;
        this.domain.active = true;
    }

    performQuery() {
        $log.info( 'queryData' );
        let params = {
            "exportLicense":          this.domain.queryData.exportLicense,
            "exportLicenseDesc":      this.domain.queryData.exportLicenseDesc,
            "exportAgency":           this.domain.queryData.exportAgency,
            "exportDestCountry":      this.domain.queryData.exportDestCountry,
            "exportDatePreparedFrom": this.domain.queryData.exportDatePreparedFrom ? this.dateToFrmtDate(this.domain.queryData.exportDatePreparedFrom ) : null,
            "exportDatePreparedTo":   this.domain.queryData.exportDatePreparedTo ? this.dateToFrmtDate(this.domain.queryData.exportDatePreparedTo ) : null,
            "exportDateValidTo":      this.domain.queryData.exportDateValidTo  ? this.dateToFrmtDate(this.domain.queryData.exportDateValidTo ) : null,
            "exportDateValidFrom":    this.domain.queryData.exportDateValidFrom ? this.dateToFrmtDate(this.domain.queryData.exportDateValidFrom ) : null,
            "exportType":             this.domain.queryData.exportType,
            "pmddtcCode":             this.domain.queryData.pmddtcCode,
            "RStatus":                this.domain.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,
            "includeChildBU":         this.domain.queryData.includeChildBU,
            "exportClassificationUs": this.domain.queryData.exportClassificationUs,
            "exportClassificationUk": this.domain.queryData.exportClassificationUk
        };
        this.dataService.getExportLicenseQueryResult( params )
            .then( data => {
                $log.info( 'getExportLicenseQueryResult: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#elQueryWarningModal').modal('show');
                } else {
                    this.domain.exportLicenseListGridData =  data.data.exportLicenseList;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default ExportLicenseQueryController;
