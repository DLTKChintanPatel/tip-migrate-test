// LINT_TAG 62373137B573C3BBAAE57FB842DC7934D7601E0DD85EB9BDE5E9CFC10E6A910C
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
                    this.domain.orignialExportLicenseRelations = angular.copy(this.domain.exportLicenseRelations);
                    if(onClick){
                        this.navToFormViewTab();
                    }else {
                        this.scope.$broadcast('EXPORT_LICENSE_CHANGED');
                    }  
                }
            } );
    }

    cancelData(){
        this.scope.$broadcast('CANCEL_DATA');
    }

    navToListTab(){
        this.$state.go('app.exportlicense.exportlicensegridview');
    }

    navToFormViewTab(){
        this.$state.go('app.exportlicense.exportlicenseformview');
    }

}

export default ExportLicenseController;
