// LINT_TAG 4C26A9284E54E043465A40B5BD7AF6AE40E9759C831EAC94C942DE3DB9DD6B7E
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { gridDoubleClick, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ExportLicenseGridViewController extends ExportLicenseController {
    constructor(exportLicenseGridViewService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, messageDialogBoxService) {
        super('exportLicenseGridView', dataService, exportlicensedomain, exportLicenseGridViewService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseGridViewService = exportLicenseGridViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.gridListContainer = this.enums.EXPORT_LICENSE_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.EXPORT_LICENSE_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs();

        this.exportLicenseListGridData = [];
        if (this.domain.exportLicenseListGridData) {
            this.exportLicenseListGridData = this.domain.exportLicenseListGridData;
        }

        let self = this;
        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.updateGridRow();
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.exportLicenseListGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    //e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.exportLicenseListGridData && self.domain.exportLicenseListGridData.length > 0) ? self.domain.exportLicenseListGridData[0] : {};
                } else {
                    //e.component.selectRowsByIndexes(self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.exportLicenseListGridData[self.domain.exportLicenseListGridData.indexOf(self.domain.currentSelectedRecord)];
                }
                self.updateGridRow();
                self.domain.copycurrentSelectedRecord = angular.copy(self.domain.currentSelectedRecord);
                self.loadExportLicenseData(false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData[0]) {
                self.domain.currentRecordIndex = self.domain.exportLicenseListGridData.indexOf(e.selectedRowsData[0]);
                self.domain.currentSelectedRecord = self.domain.exportLicenseListGridData[self.domain.exportLicenseListGridData.indexOf(e.selectedRowsData[0])];
                self.domain.copycurrentSelectedRecord = angular.copy(self.domain.currentSelectedRecord);
                self.loadExportLicenseData(false);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.copycurrentSelectedRecord = angular.copy(self.domain.currentSelectedRecord);
                if (gridDoubleClick(e)) {
                    self.loadExportLicenseData(true);
                } else {
                    self.loadExportLicenseData(false);
                    self.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.gridListContainer, self.gridListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang.EXPORT_LICENSE
            },
            {
                "alignment": 'center',
                "dataField": 'exportLicenseDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'exportAgency',
                "caption":   lang.ISSUING_AGENCY
            },
            {
                "alignment": 'center',
                "dataField": 'exportDestCountry',
                "caption":   lang.DESTINATION_COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'exportDatePrepared',
                "caption":   lang.DATE_PREPARED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang.LICENSE_VALID_UNTIL
            },
            {
                "alignment": 'center',
                "dataField": 'exportType',
                "caption":   lang.LICENSE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'pmddtcCode',
                "caption":   lang.PM_DDTC_APPLICANT_REGISTRANT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
                // calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang.EXPORT_CLASSIFICATION_US
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang.EXPORT_CLASSIFICATION_UK
            }

        ];
        return columns;
    }
}

export default ExportLicenseGridViewController;
