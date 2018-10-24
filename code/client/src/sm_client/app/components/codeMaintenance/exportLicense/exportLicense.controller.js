// LINT_TAG DF03C2860E87DDB8E2AD41C3F3F7D2F852207E214773735C95B47A3EE3E315B5
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class ExportLicenseController extends ComponentController {
    constructor ( name, dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = exportlicensedomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.exportLicenseService = exportlicenseservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("ExportLicenseController tip:logout");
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

    loadExportLicenseData(onClick){
        $log.info( 'loadExportLicenseData' );
        let params = {
            elsn: this.domain.currentSelectedRecord.elsn,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.getExportLicenseData( params )
            .then( data => {
                $log.info( 'getExportLicenseData: ', data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#elWarningModal').modal('show');
                } else {
                    this.domain.selectedExportLicenseData = data.data.customerSitesData;
                    if(onClick){
                        this.navToFormViewTab();
                    }else {
                        this.customerScope.$broadcast('EXPORT_LICENSE_CHANGED');
                    }  
                }
            } );
    }

    navToListTab(){
        this.$state.go('app.exportlicense.exportlicensegridview');
    }

    navToFormViewTab(){
        this.$state.go('app.exportlicense.exportlicenseformview');
    }

}

export default ExportLicenseController;
