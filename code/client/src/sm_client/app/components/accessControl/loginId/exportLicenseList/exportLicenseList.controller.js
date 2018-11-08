// LINT_TAG 595CC041FD3DB36502072916D45FC391128C68F90FABAE52ED9B182214FE6A07
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ExportLicenseListController extends LoginIdController {
    constructor(exportLicenseListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('exportLicenseList', dataService, loginIdDomain, exportLicenseListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = loginIdDomain;
        this.exportLicenseListService = exportLicenseListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.setMenuItemAccess("ACtsExportLicense319");
        this.exportLicenseListGridContainer = 'exportLicenseListGridContainer';
        this.exportLicenseListGridCanEdit = !this.domain.isScreenReadOnly;

        this.getExportLicenseList();
        
        var self = this;
        if ( self.vari ) {
            self.exportLicenseListGridConfig = self.listGetGridConfig( self );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.exportLicenseListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("exportLicenseList tip:logout");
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

        $scope.$on('LOGIN_ID_RECORD_CHANGED', function (event, arg) {
            self.getExportLicenseList();
        });

        this.activate();
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.exportLicenseListService.getListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.onContentReady = ( e ) => {

        };
        gridConfig.onSelectionChanged = ( e ) => {
 
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }


    getExportLicenseList(){
        if(this.domain.currentSelectedLoginIdRecord) {
            let request = {
                "loginId": this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.userData.businessUnit, 
                "masterBusinessUnit": this.userData.masterBusinessUnit
            }

            this.exportLicenseListService.getLoginIdExportLicenseList(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { data: data.message });
                    } 
                    else{
                        this.exportLicenseListGridData = data.exportLicenseList;
                    }
            });
        }
    }
  
}

export default ExportLicenseListController;
