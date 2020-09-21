// LINT_TAG 3B87B9F73EA4F627C4EEC55C52F22E61DD3B2A546E9CF0C7C9D96E249F10B7E8
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid } from '../../grid/grid.controller';

class ApqListController extends AdvProductQualityController {
    constructor ( apqListService, dataService, advProductQualityDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( 'apqList', dataService, advProductQualityDomain, apqListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        //this.domain.clear();
        this.apqListService = apqListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.apqListGridContainer = this.enums.ADV_PRODUCT_QUALITY_LIST_GRID_CONTAINER;
        this.apqListGenericName = this.enums.ADV_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME;
        this.gridcanedit = false;
        this.firstLoad = true;
        this.apqListGridData = [];
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        $log.info("autoload: ", this.autoload);
        this.queryArg = {
            "queryType":    'APQ',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadApqList,
            "autoLoad":     this.autoload,
            "ctx":          this
        };

        this.qyeryButton = false;

        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if ( this.vari ) {
            //todo
            // this.domain.pwadminLoaded.then(() => {
            this.apqListGridConfig = this.getListGridConfig( this.vari );
            // });
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                // this.domain.pwadminLoaded.then(() => {
                this.apqListGridConfig = this.getListGridConfig( this.vari );
                // });
            } );
        }

        this.applyMenuItemAccess ();

        if (this.passedQuery) {
            this.loadApqList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && !this.passedQuery) {
            this.apqListGridData = this.domain.originalApqGridData;
            this.domain.currentGridResults = this.apqListGridData;
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", self.queryArg );
        } );

        $scope.$on( 'APQ_RECORD_CHANGED', function () {
            self.changeSelectedRow(false);
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.currentApqRecordIndex >= 0 ) {
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentApqRecordIndex], this.scope );
        }
    }

    applyMenuItemAccess () {
        // this.domain.userHasEditAccess = false;
        // if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
        //     if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
        //         this.domain.userHasEditAccess = true;
        //     }
        // } else {
        //     this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
        //     this.$state.go( 'error', { "data": this.warningMessage } );
        // }
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.apqListService.getListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        // todo
        // gridConfig.export = {
        //     "enabled":                 this.domain.apqPwadmin.alwProcessGridExport == 'T',
        //     "allowExportSelectedData": this.domain.apqPwadmin.alwProcessGridExport == 'T'
        // };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e, true );
            $log.info( 'onContentReady', e );
            this.domain.currentGridResults = e.component.getVisibleRows().map(row => row.data);
            var dataGrid = getGridInstance(self.apqListGridContainer);
            if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0 && self.firstLoad) {
                self.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.selectedApqListRow;
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    if (e.component.getSelectedRowsData(0)[0]) {
                        self.domain.selectedApqListRow = e.component.getSelectedRowsData(0)[0];
                        self.domain.currentApqRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                        //TODO
                        // self.apqRowData = e.component.getSelectedRowsData(0)[0];
                        // self.apqRowData.isApqViewOnly = true;
                        // let defer = self.getApqData(self.apqRowData);
                        // defer.then(data => {
                        //     if (!data.message || data.messageType === 'INFO') {
                        //         super.updateDomainData(data, self.parentScope);
                        //     }

                        //     self.apqRowData.isApqViewOnly = false;
                        // });
                        self.changeSelectedRow(false);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow(false);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //Unlock apq record unselected row
            if ( e.currentDeselectedRowKeys.length > 0 ) {
                //Unlock apq record unselected row
                // super.unlockApq( e.currentDeselectedRowKeys[0].apqsn, true ); //TODO
            }
            this.domain.allSelectedApqListRows = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if (( self.clickTimer && self.lastRowCLickedId === e.rowIndex )) {
                $log.info("rowIndex: ", e.rowIndex);
                clearTimeout(self.clickTimer);
                self.clickTimer = null;
                self.lastRowCLickedId = e.rowIndex;
                // self.getDataAndGo(e.data); //TODO
            } else {
                self.lastRowCLickedId = e.rowIndex;
                $log.info("lastRowCLickedId: ", self.lastRowCLickedId);
                self.clickTimer = setTimeout(function () {
                    //single click
                    $log.info("single");
                    if (e.data) {
                        self.domain.selectedApqListRow = e.data;
                        self.domain.currentApqRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                        // self.apqRowData = e.data; //TODO
                        // self.apqRowData.isApqViewOnly = true;
                        // let defer = self.getApqData(self.apqRowData, true);
                        // defer.then(data => {
                        //     if (!data.message || data.messageType === 'INFO') {
                        //         self.updateDomainData(data, self.parentScope);
                        //     }

                        //     self.apqRowData.isApqViewOnly = false;
                        // });
                        self.changeSelectedRow(false);
                    }
                }, 400);
            }
            self.lastRowCLickedId = e.rowIndex;
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.apqListGridContainer, this.apqListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.apqListGridContainer, self.apqListGenericName, self.gridConfigList, self.vari[0]);
            //Add refresh button
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push( mr );

            //Add pivot grid button
            // activatePivotGrid( e, this.vari[0], this.findFormLoaded );
        };
        return gridConfig;
    }

    getDataAndGo(source) {
        // let defer = this.getApqData( source );
        // defer.then( data => {
        //     $log.info( 'Received Selected Row Data: ', data );
        //     if ( data.message && data.messageType === 'ERROR' ) {
        //         this.$state.go( 'error', { "data": data.message } );
        //     } else {
        //         if ( data ) {
        //             this.domain.currentApqRecordIndex = this.domain.currentGridResults.indexOf( source );
        //             this.domain.setSelectedListRow( this.domain.currentGridResults[this.domain.currentApqRecordIndex] );
        //             super.updateDomainData( data, this.parentScope );
        //             // this.domain.setDomainData( data );
        //             this.navigateToIdentificationTab( data.apqResults );
        //         }
        //     }
        // } );
    }

    loadApqList ( params, qsource ) {
        //TODO check if this is necessary
        // if (qsource == 'QF') {
        //     this.domain.qfQuery = angular.copy(params);
        // }
        this.domain.currentApqRecordIndex = 0;
        this.domain.query = params;
        $log.info(`queryApqList start: ${new Date().getTime() - this.domain.startMs}`);
        this.apqListGridData = this.dataService.queryApqList( params )
            .then( data => {
                $log.info(`queryApqList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info( 'loadApqList Received: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    $log.info( "loadApqList.messageType: " + data.data.messageType );
                    this.apqListGridData = data.data.apqResultDTOList ? data.data.apqResultDTOList : [];
                    // this.updateDateGridColumnsToMapSource();
                    this.apqPwadmin = data.data.apqPwadmin;
                    this.domain.apqPwadmin = this.apqPwadmin ;
                    this.firstLoad = true;
                    this.domain.originalApqGridData = this.apqListGridData;
                    this.domain.currentGridResults = this.apqListGridData;
                    this.domain.currentapqRecordIndex = 0;
                    this.domain.selectedApqListRow = this.apqListGridData[0];
                    if (this.apqListGridData && this.apqListGridData.length == 1) {
                        this.getDataAndGo(this.domain.selectedApqListRow);
                    }
                }
            } );
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadApqList( params );
        }
    }

    getApqData ( rowData, hideLoadPanel ) {
        return this.apqListService.getApqData( rowData, hideLoadPanel );
    }

    navigateToIdentificationTab ( apqRecord ) {
        //TODO
        // super.setHeaderInfo( apqRecord, this.parentScope );
        // this.navigateToIdentification();
    }

    changeSelectedRow (preserve) {
        this.domain.clearPreviousStateData();
        let dataGrid = getGridInstance( this.apqListGridContainer );
        if (dataGrid.pageSize() != 8) {
            dataGrid.pageSize(8);
        }
        if (this.domain.allSelectedApqListRows && this.domain.allSelectedApqListRows.length > 1) {
            dataGrid.selectRows( this.domain.allSelectedApqListRows, preserve );
        } else {
            dataGrid.selectRows( selectedApqListRow, preserve );
        }
        this.scrollToSelectedListRow(dataGrid, this.domain.currentApqRecordIndex);
        //TODO
        // let apqData = this.domain.getApqData();
        // let apqRecordRec = apqData ? apqData.apqResults : {};
        // super.setHeaderInfo(apqRecordRec, this.parentScope);
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }
}

export default ApqListController;