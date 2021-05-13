// LINT_TAG 88F9D35BD5C0CD64A97CDD519A0740E3EEB7D28A8CEAB1CCC233EAB8B5D133B7
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { setupConditionFormat, openConditionFormat } from '../../common/conditionFormat/conditionFormat.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openMassReassCommForNcCa } from '../../common/massReassCommForNcCa/massReassCommForNcCa.controller';
import moment from 'moment';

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
        //this.domain.clear();
        this.caListService = caListService;
        this.filter = null;
        this.sortOptions = null;
        this.pivotGridConfig = null;
        this.caListGridContainer = 'caListGridContainer';
        // this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caListgridCanEdit = false;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        $log.info("internalUser: ", this.internalUser, this.userData.suppliers.length);
        this.firstLoad = true;
        this.caListGridData = [];
        this.formattingConditions = [];
        this.domain.setProcessEnabled( false );
        this.domain.sName = $state.current.name;
        this.findFormLoaded = {};
        this.autoload = ((this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) || this.passedQuery) ? false : true;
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

        if (this.passedQuery) {
            this.mapSource = null;
            this.loadCAList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && !this.passedQuery) {
            this.caListGridData = this.domain.getGridResults();
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.caListGridData,
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                //add data segments in the grid columns
                var columns = self.buildAdditionalGridColumns(self);
                self.pivotGridConfig = updatePivotGridConfig(self.caListGridData, 'caListPivot', self, self.gridConfigList, 'caListPivotGeneric', columns);
                self.pivotGridConfig.pivotgridcontainer = "caListPivot";
                self.pivotGridConfig.stategenericname = 'caListPivotGeneric';
                self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'caListPivot', 'caListPivotGeneric');
            }, 0);
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", self.queryArg );
        } );

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, "CA");
        });

        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.changeSelectedRow(false);
        } );
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.currentCaRecordIndex >= 0 ) {
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex], this.scope );
        }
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
        if (this.caListGridConfig && this.caListGridConfig.columns) {
            for (let column of this.caListGridConfig.columns) {
                for (let detailedColumn of detailedColumns) {
                    if (column.dataField == detailedColumn.dataField) {
                        datagrid.columnOption(column.dataField, 'visible', this.domain.showDetailed);
                        break;
                    }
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
        gridConfig.selection = {
            "mode": 'multiple'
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
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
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

        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            superOnContentReady( e, true );

            $log.info( 'onContentReady', e );
            var dataGrid = getGridInstance(self.caListGridContainer);
            if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0 && self.firstLoad && dataGrid.pageSize() != 0) {
                self.firstLoad = false;
                self.filter = dataGrid.getCombinedFilter();
                $log.info('filter', self.filter);
                self.sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    if (e.component.getSelectedRowsData(0)[0]) {
                        self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                        self.caRowData = e.component.getSelectedRowsData(0)[0];
                        self.caRowData.isCaViewOnly = true;
                        let defer = self.getCA(self.caRowData);
                        defer.then(data => {
                            if (!data.message || data.messageType === 'INFO') {
                                super.updateDomainData(data, self.parentScope);
                            }

                            self.caRowData.isCaViewOnly = false;
                        });
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow(false);
                }

                if (self.mapSource) {
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);

                    let self_ = this;
                    if (self.filter || self.sortOptions) {
                        self_.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.domain.selectedListRow || self_.domain.currentGridResults.indexOf(self_.domain.selectedListRow) < 0) {
                                    self_.domain.currentCaRecordIndex = 0;
                                    self_.domain.selectedListRow = self_.domain.currentGridResults[0];
                                }
                                self_.changeSelectedRow();
                            });
                    }
                }
            }

            if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                $log.info('filter', newFilter);
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;

                    if (self.mapSource) {
                        self.mapSource.filter(self.filter ? self.filter : null);
                        self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);
                        let self_ = this;
                        if (newFilter || newSortOptions) {
                            self_.mapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.setCurrentGridResults(items);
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
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //Unlock ca record unselected row
            if ( e.currentDeselectedRowKeys.length > 0 ) {
                //Unlock ca record unselected row
                super.unlockCa( e.currentDeselectedRowKeys[0].casn, true);
            }
            this.domain.allSelectedListRows = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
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
                            self.domain.currentCaRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                            self.caRowData = e.data;
                            self.caRowData.isCaViewOnly = true;
                            let defer = self.getCA(self.caRowData, true);
                            defer.then(data => {
                                if (!data.message || data.messageType === 'INFO') {
                                    self.updateDomainData(data, self.parentScope);
                                }

                                self.caRowData.isCaViewOnly = false;
                            });
                            self.changeSelectedRow(false);
                        }
                    }, 400);
                }
                self.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                self.formatRows(e);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.caListGridContainer, this.caListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.caListGridContainer, self.caListConfigGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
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

            //Add conditional formatting icons
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": false,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function () {
                        self.openConditionalFormattingModal();
                    },
                }
            };

            e.toolbarOptions.items.unshift(settings);

            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.findFormLoaded, 'caListPivot');
        };
        return gridConfig;
    }

    openConditionalFormattingModal() {
        openConditionFormat();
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

    loadCAList ( params, qsource ) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;
        $log.info(`queryCAList start: ${new Date().getTime() - this.domain.startMs}`);
        this.caListGridData = this.dataService.queryCAList( params )
            .then( data => {
                $log.info(`queryCAList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info( 'loadCAList Received: ', data );
                if ( data.data.message && data.data.messageType != "INFO" ) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    $log.info( "loadCAList.messageType: " + data.data.messageType );
                    this.caListGridData = data.data.caresponseDTO ? data.data.caresponseDTO : [];
                    var columns = this.buildAdditionalGridColumns(this);
                    this.updateDateGridColumnsToMapSource();
                    this.pivotGridConfig = updatePivotGridConfig(this.caListGridData, 'caListPivot', this, this.gridConfigList, 'caListPivotGeneric', columns);
                    this.pivotGridConfig.pivotgridcontainer = "caListPivot";
                    this.pivotGridConfig.stategenericname = 'caListPivotGeneric';
                    this.pivotGridConfig.stateStoring = initGridStateStoring(this, 'caListPivot', 'caListPivotGeneric');
                    this.domain.setSelectedListRow( null );
                    this.caPwadmin = data.data.caPwadmin;
                    this.domain.setCaPwadmin( this.caPwadmin );
                    this.mapSource = new DevExpress.data.DataSource( {
                        "store":    this.caListGridData,
                        "paginate": false,
                        "pageSize": 8
                    } );
                    this.firstLoad = true;
                    this.domain.setCurrentGridResults( this.caListGridData );
                    this.domain.setGridResults( this.caListGridData );
                    if (this.caListGridData && this.caListGridData.length == 1 && params.previewQuery != true) {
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
        let columns = self.caListService.getListGridColumns(this.vari[0]);
        let state = dataGrid.state();

        dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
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
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        dataGrid.endUpdate();
        return columns;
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
        this.domain.clearPreviousStateData();
        let dataGrid = getGridInstance( this.caListGridContainer );
        if (dataGrid.pageSize() != 8) {
            dataGrid.pageSize(8);
        }
        if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
            dataGrid.selectRows( this.domain.allSelectedListRows, preserve );
        } else {
            dataGrid.selectRows( this.domain.selectedListRow, preserve );
        }
        this.scrollToSelectedListRow(dataGrid, this.domain.currentCaRecordIndex);
        let caData = this.domain.getCaData();
        let caRecordRec = caData ? caData.caResults : {};
        super.setHeaderInfo(caRecordRec, this.parentScope);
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

    updateDateGridColumnsToMapSource() {
        var datagrid = getGridInstance(this.caListGridContainer);
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (var j = 0; j < this.caListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (this.caListGridData[j][dateFields[k]]) {
                    this.caListGridData[j][dateFields[k]] = new Date(this.caListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if ((!super.getGoingToState().includes("app.correctiveaction") || super.getGoingToState().includes("app.correctiveaction.calist")) && this.domain.selectedListRow && this.domain.selectedListRow.casn > 0) {
                    super.unlockCa(this.domain.selectedListRow.casn);
                    this.domain.setCaReturnState(null);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                if (this.domain.selectedListRow && this.domain.selectedListRow.casn > 0) {
                    super.unlockCa(this.domain.selectedListRow.casn);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openMassCommentReass() {
        this.findFormLoaded.massReassComm = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let selectRows = gridGetSelectedRowsDataAll(this.caListGridContainer);
            selectRows = this.arrayUnique(selectRows);
            if (selectRows.length > 0) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType":    "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0;i < selectRows.length;i++) {
                    let rec = {
                        "caNumber":     selectRows[i].canumber,
                        "casn":         selectRows[i].casn,
                        "caStatus":     selectRows[i].caStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "caWhoResp":    selectRows[i].caWhoResp
                    };
                    let rec2 = {
                        "lockSN":       selectRows[i].casn,
                        "moduleCode":   "CA",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.dataService.massLockRecords(this.paramsForRecLock);
                openMassReassCommForNcCa(this, "CA", selectedRowData);
            }
        }, 0);
    }

    arrayUnique (arr) {
        return arr.filter(function(item, index) {
            return arr.indexOf(item) >= index;
        });
    }

    cancelMassReassComm() {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.dataService.massLockRecords(this.paramsForRecLock);
    }

    massCommentsReassignEnable() {
        if (this.domain.caPwadmin.allowMassComments == 'T') {
            return true;
        }
        return false;
    }

    formatRows(e) {
        $log.info("formatRows", e);
        if (e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if ( cf.enabled == 'T') {
                    let appliesToRow = this.processFormatGroup(cf.details, e.data);
                    //If condition conflicts with each other than later condition will override previous condition
                    if (appliesToRow && cf.fillColor) {
                        e.rowElement.css('background', cf.fillColor);
                        e.rowElement.removeClass("dx-row-alt");
                    }
                    if (appliesToRow && cf.textColor) {
                        e.rowElement.css('color', cf.textColor);
                    }
                }
            }
        }
    }

    processFormatGroup(group, data) {
        $log.info("processFormatGroup", group);
        let relation = group.relation;
        let conditions = group.conditions;
        if (relation == 'AND') {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (!res) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (res) {
                    return true;
                }
            }
            return false;
        }
    }

    nextEscDateProcess(lval, compare, rarr) {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            this.currentDate = new Date();
            this.currentDate.setHours(0, 0, 0, 0);
            let currentDate = moment(this.dateToFrmtDate(this.currentDate));
            let expirationDate = moment(this.dateToFrmtDate(lval)).toDate();
            let updatedDate = currentDate.add(val, 'days').toDate();
            switch (compare) {
                case "EQUALS2":
                    if (currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "NOTEQ2":
                    if (!currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "GTEQ2":
                    if (updatedDate <= expirationDate) {
                        return true;
                    }
                    break;
                case "LTEQ2":
                    if (updatedDate >= expirationDate) {
                        return true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    numberProcess(lval, compare, rarr) {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            switch (compare) {
                case "EQUALS":
                    if (lval == val) {
                        res = true;
                    }
                    break;
                case "NOTEQ":
                    if (lval != val) {
                        res = true;
                    }
                    break;
                case "GTEQ":
                    if (lval >= val) {
                        res = true;
                    }
                    break;
                case "LTEQ":
                    if (lval <= val) {
                        res = true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    processFormatCriteria(crit, data) {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        switch (crit.columnValue) {
            case "caNextEscDate":
                if (data.nextEscDate ) {
                    // return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (data.nextEscDate) {
                            data.nextEscDate = this.dateToFrmtDate(data.nextEscDate);
                            return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
                        }
                    }
                } else {
                    return false;
                }
                break;
            case "caPriority":
                if (data.caDocumentPriority) {
                    return this.numberProcess(data.caDocumentPriority, crit.operationValue, arr);
                } else {
                    return false;
                }
            case "caStatus":
                if (data.caStatus) {
                    let obj = arr.find(function (o) {
                        return o == data.caStatus;
                    });
                    switch (crit.operationValue) {
                        case "INLIST7":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "ISBLANK1":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            default:
                return false;
        }
    }
}

export default CaListController;
