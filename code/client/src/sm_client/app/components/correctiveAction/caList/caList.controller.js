// LINT_TAG 340B56D1E107CB1CF43A9DFB0356FEC3BBF34D7B8CAB959483E9CCB44E9AE2EB
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor ( caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile) {
        super( 'caList', dataService, correctiveactiondomain, caListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.domain.clear();
        this.caListService = caListService;
        this.pivotGridConfig = null;
        this.caListGridContainer = 'caListGridContainer';
        // this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caListgridCanEdit = false;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        $log.info("internalUser: ", this.internalUser, this.userData.suppliers.length);
        this.firstLoad = true;
        this.caListGridData = [];
        this.domain.setProcessEnabled( false );

        this.autoload = (this.domain.getCurrentGridResults().length > 0 || this.passedQuery) ? false : true;
        $log.info("autoload: ", this.autoload);
        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };
        this.queryArg = {
            "queryType":    'CA',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadCAList,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

        this.qyeryButton = false;

        this.parentScope = $scope.$parent.$parent.vm;
        this.gridConfigName = "";
        this.caListConfigGenericName = this.enums.CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.caTypeListConfigGenericName = 'catypelist';

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "caList tip:logout" );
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
        //    $log.info("this.vari", this.vari );
            this.domain.pwadminLoaded.then(() => {
                this.caListGridConfig = this.getListGridConfig( this.vari );
            });
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                this.domain.pwadminLoaded.then(() => {
                    this.caListGridConfig = this.getListGridConfig( this.vari );
                });
            } );
        }

        this.domain.setIsStateFromCaUIConfig( false );
        this.applyMenuItemAccess ();

        if ( this.domain.getCurrentGridResults().length > 0 ) {
            this.caListGridData = this.domain.getCurrentGridResults();
            this.pivotGridConfig = updatePivotGridConfig( this.caListGridData );
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.caListGridData,
                "paginate": false
            } );
        } else if (this.passedQuery) {
            this.loadCAList(this.passedQuery);
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", self.queryArg );
        } );

        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.changeSelectedRow(false);
        } );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
            if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
                this.domain.userHasEditAccess = true;
            }
        } else {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }
    }

    updateColumns(showDetailed, vari) {
        this.domain.showDetailed = showDetailed;
        let datagrid = getGridInstance( this.caListGridContainer );
        datagrid.beginUpdate();
        let detailedColumns = this.caListService.getDetailedPartListGridColumns( vari[0] );
        for (let column of this.caListGridConfig.columns) {
            for (let detailedColumn of detailedColumns) {
                if (column.dataField == detailedColumn.dataField) {
                    datagrid.columnOption(column.dataField, 'visible', this.domain.showDetailed);
                    break;
                }
            }
        }
        datagrid.endUpdate();
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caListService.getListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.export = {
            "enabled":                 this.domain.getCaPwadmin().alwProcessGridExport == 'T',
            "allowExportSelectedData": this.domain.getCaPwadmin().alwProcessGridExport == 'T'
        };
        // gridConfig.selection = {
        //     //mode: this.domain.getCaPwadmin().alwProcessRptPrint == 'T' ? 'multiple' : 'single'
        //     mode : 'multiple'
        // };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.customizeColumns = (columns) => {
            let detailedColumns = self.caListService.getDetailedPartListGridColumns( vari[0] );
            for (let column of gridConfig.columns) {
                for (let detailedColumn of detailedColumns) {
                    if (column.dataField == detailedColumn.dataField) {
                        column.visible = self.domain.showDetailed;
                        break;
                    }
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );

            $log.info( 'onContentReady', e );
            var dataGrid = getGridInstance(this.caListGridContainer);
            if (this.domain.getCurrentGridResults().length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    if (e.component.getSelectedRowsData(0)[0]) {
                        self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                        this.caRowData = e.component.getSelectedRowsData(0)[0];
                        this.caRowData.isCaViewOnly = true;
                        let defer = this.getCA(this.caRowData);
                        defer.then(data => {
                            if (!data.message || data.messageType === 'INFO') {
                                super.updateDomainData(data, this.parentScope);
                            }

                            this.caRowData.isCaViewOnly = false;
                        });
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow(false);
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.setCurrentGridResults(this.mapSource.store()._array);

                let self_ = this;
                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.setCurrentGridResults(items);
                            // if ( !self_.firstLoad ) {
                            //     self_.domain.currentCaRecordIndex = 0;
                            //     self_.setRecord( ( self_.domain.getCurrentGridResults()[self_.domain.currentCaRecordIndex] ), self_.parentScope );
                            //     self.changeSelectedRow();
                            // } else {
                            //     self_.firstLoad = false;
                            // }
                        });
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //Unlock ca record unselected row
            if ( e.currentDeselectedRowKeys.length > 0 ) {
                //Unlock ca record unselected row
                super.unlockCa( e.currentDeselectedRowKeys[0].casn, true );
            }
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
                self.getDataAndGo(e.data);
            } else {
                self.lastRowCLickedId = e.rowIndex;
                $log.info("lastRowCLickedId: ", self.lastRowCLickedId);
                self.clickTimer = setTimeout(function () {
                    //single click
                    $log.info("single");
                    if (e.data) {
                        self.domain.setSelectedListRow(e.data);
                        self.caRowData = e.data;
                        self.caRowData.isCaViewOnly = true;
                        let defer = self.getCA(self.caRowData, true);
                        defer.then(data => {
                            if (!data.message || data.messageType === 'INFO') {
                                self.updateDomainData(data, self.parentScope);
                            }

                            self.caRowData.isCaViewOnly = false;
                        });
                    }
                }, 400);
            }
            self.lastRowCLickedId = e.rowIndex;
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.caListGridContainer, this.caListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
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
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.caListGridData );
        };
        return gridConfig;
    }

    getDataAndGo(source) {
        let defer = this.getCA( source );
        defer.then( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message && data.messageType === 'ERROR' ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                if ( data ) {
                    this.domain.currentCaRecordIndex = this.domain.currentGridResults.indexOf( source );
                    this.domain.setSelectedListRow( this.domain.currentGridResults[this.domain.currentCaRecordIndex] );
                    super.updateDomainData( data, this.parentScope );
                    // this.domain.setDomainData( data );
                    this.navigateToIdentificationTab( data.caResults );
                }
            }
        } );
    }

    loadCAList ( params ) {
        this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;
        this.caListGridData = this.dataService.queryCAList( params )
            .then( data => {
                $log.info( 'loadCAList Received: ', data );
                if ( data.data.message ) {
                    this.$state.go( 'error', { "data": data.data.message } );
                } else {
                    $log.info( "loadCAList.messageType: " + data.data.messageType );
                    this.caListGridData = data.data.caresponseDTO;
                    this.buildAdditionalGridColumns(this);
                    this.pivotGridConfig = updatePivotGridConfig( this.caListGridData );
                    this.domain.setSelectedListRow( null );
                    this.domain.setCurrentGridResults( data.data.caresponseDTO );
                    this.caPwadmin = data.data.caPwadmin;
                    this.domain.setCaPwadmin( this.caPwadmin );
                    this.mapSource = new DevExpress.data.DataSource( {
                        "store":    this.caListGridData,
                        "paginate": false
                    } );
                    if (this.caListGridData && this.caListGridData.length == 1) {
                        this.domain.currentCaRecordIndex = 0;
                        this.domain.setSelectedListRow(this.caListGridData[0]);
                        this.getDataAndGo(this.domain.getSelectedListRow());
                    }
                    this.updateColumns(params.showLine, this.vari);
                    // this.setGridOptions();
                }
            } );
    }

    // setGridOptions() {
    //     let datagrid = getGridInstance(this.caListGridContainer);
    //     if (this.domain && this.domain.caPwadmin && this.domain.caPwadmin.alwProcessRptPrint == 'T') {
    //         datagrid.option("selection.mode", "multiple");
    //     } else {
    //         datagrid.option("selection.mode", "single");
    //     }
    //     datagrid.repaint();
    // }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance( self.caListGridContainer );
        let addon;
        if (self.caListGridData && self.caListGridData[0] && self.caListGridData[0].additionalFields) {
            addon = self.caListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }
        let keepList = angular.copy(addon);
        let visCols = dataGrid.getVisibleColumns();
        $log.info("visCols: ", visCols);

        dataGrid.beginUpdate();
        // clear additional data columns not used in the current data set
        for (let i = visCols.length - 1; i >= 0; i--) {
            if (visCols[i].index < 0 || !visCols[i].dataField || !visCols[i].dataField.startsWith("additionalFields")) {
                continue;
            }
            let index = visCols[i].index;
            let dispName = "";
            if (visCols[i].name) {
                dispName = visCols[i].name.substring(3);
            }
            let idx = keepList.findIndex( item => item.displayName === dispName );
            if (idx < 0) {
                // not found, remove column
                dataGrid.deleteColumn(index);
                $log.info("delete: ", index);
            } else {
                // found, leave it and remove entry from keepList as it's been used.
                keepList.splice(idx, 1);
            }
        }
        // correctly connect or add columns as needed.
        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            // existing field?
            let colopt = null;
            colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
                //dataGrid.columnOption(index, 'added.dataField', field);
                $log.info("connect columns: ", index, field);
            } else {
                let display = self.getVariMessage(addon[i].displayName);
                let type = "string";
                if (addon[i].name.includes("DATE")) {
                    type = "datetime";
                } else if (addon[i].name.includes("NUMBER")) {
                    type = "number";
                }
                let column = {
                    "name":      name,
                    "alignment": 'center',
                    "dataField": field,
                    "dataType":  type,
                    "caption":   display
                };
                dataGrid.addColumn(column);
                $log.info("addColumn: ", column);
            }
        }

        visCols = dataGrid.getVisibleColumns();
        $log.info("visCols after: ", visCols);
        dataGrid.endUpdate();
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadCAList( params );
        }
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getCA ( rowData, hideLoadPanel ) {
        return this.caListService.getCaData( rowData, hideLoadPanel );
    }
    navigateToIdentificationTab ( caRecord ) {
        super.setHeaderInfo( caRecord, this.parentScope );
        this.navigateToIdentification();
    }

    changeSelectedRow (preserve) {
        let dataGrid = getGridInstance( this.caListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, preserve );
    }
}

export default CaListController;
