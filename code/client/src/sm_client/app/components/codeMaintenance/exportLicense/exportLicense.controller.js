// LINT_TAG 9E53B1AEF2976DDEA844945A4A5DD21136FDE8084D3307628748E677CF878605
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
                    this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                    if(onClick){
                        this.navToFormViewTab();
                    }else {
                        this.scope.$broadcast('EXPORT_LICENSE_CHANGED');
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
