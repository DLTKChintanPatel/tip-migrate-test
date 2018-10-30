// LINT_TAG 45B1CBA65C411C7DA58CB545471A3D673074E422EEDCB99488240632F1671BB6
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseGridViewController extends ExportLicenseController {
    constructor(exportLicenseGridViewService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicenseGridView', dataService, exportlicensedomain, exportLicenseGridViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseGridViewService = exportLicenseGridViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        this.exportLicenseListGridData = []
        if(this.domain.exportLicenseListGridData){
            this.exportLicenseListGridData = this.domain.exportLicenseListGridData;
        }
        
        let self = this;
        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('REACTIVATE_RECORD', function (event, arg) {
            self.domain.exportLicenseListGridData.splice(currentRecordIndex, 1);
            if (self.domain.exportLicenseListGridData.length > 0) {
                self.domain.currentRecordIndex = 0;
                self.domain.currentSelectedRecord = self.domain.exportLicenseListGridData[0];
            } else {
                self.domain.currentRecordIndex = -1;
                self.domain.currentSelectedRecord = {};
            }
            self.updateGridRow();
            self.loadExportLicenseData(false);
        });

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseGridView tip:logout");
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

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.exportLicenseListGridData.length > 0){
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.exportLicenseListGridData && self.domain.exportLicenseListGridData.length > 0) ? self.domain.exportLicenseListGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.exportLicenseListGridData[self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord)];
                }
                self.loadExportLicenseData(false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            if(e.selectedRowsData[0]){
            self.domain.currentRecordIndex = self.domain.exportLicenseListGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.exportLicenseListGridData[self.domain.exportLicenseListGridData.indexOf(e.selectedRowsData[0])];
            //self.loadExportLicenseData(false);           
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if(e.data){
                self.domain.currentSelectedRecord = e.data;
                self.loadExportLicenseData(true);
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'exportLicense',
               caption: lang.EXPORT_LICENSE
           }, 
           {            
                alignment: 'center',
                dataField: 'exportLicenseDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'exportAgency',
                caption: lang.ISSUING_AGENCY
            },
            {            
                alignment: 'center',
                dataField: 'exportDestCountry',
                caption: lang.DESTINATION_COUNTRY
            },
            {            
                alignment: 'center',
                dataField: 'exportDatePrepared',
                caption: lang.DATE_PREPARED
            },
            {            
                alignment: 'center',
                dataField: 'exportDateValid',
                caption: lang.LICENSE_VALID_UNTIL
            },
            {            
                alignment: 'center',
                dataField: 'exportType',
                caption: lang.LICENSE_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'pmddtcCode',
                caption: lang.PM_DDTC_APPLICANT_REGISTRANT_CODE
            },
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }
    
  
}

export default ExportLicenseGridViewController;
