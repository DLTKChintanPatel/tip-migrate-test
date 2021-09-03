// LINT_TAG 68932F4CF0040A6895CF88E9CA38B94F3D0DF838B799DA0359D0ED954A34A3BE
'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskManagement.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid } from '../../grid/grid.controller';

class RskListController extends RiskManagementController {
    constructor ( rskListService, riskManagementService, dataService, riskManagementDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, $compile) {
        super( 'rskList', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.rskListService = rskListService;
        this.rskListGridContainer = this.enums.RISK_MANAGEMENT_LIST_GRID_CONTAINER;
        this.rskListGenericName = this.enums.RISK_MANAGEMENT_LIST_GRID_GENERIC_NAME;
        this.rskListgridCanEdit = false;
        this.$compile = $compile;
        this.firstLoad = true;
        this.rskListGridData = [];
        this.rskMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;

        // $log.info("autoload: ", this.autoload);
        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };
        this.queryArg = {
            "queryType":    'RSK',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadRskList,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "rskList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        if ( this.vari ) {
            this.rskListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                this.rskListGridConfig = this.getListGridConfig(this.vari);
            } );
        }

        if (this.passedQuery) {
            this.loadRskList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.rskListGridData = angular.copy(this.domain.originalRskGridData);
            this.rskMapSource = new DevExpress.data.DataSource( {
                "store":    this.rskListGridData.slice(),
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                this.buildAdditionalGridColumns(this);
            }, 0);
            this.domain.currentGridResults = this.rskListGridData;
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', () => {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", this.queryArg );
        } );

        $scope.$on( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.changeSelectedRow(false);
            this.subscribeForRecordLockNotification();
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedRskListRow ) {
            this.setCurrentRecord( this.domain.selectedRskListRow );
        }
        this.domain.currentTab = this.name;
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.rskListService.getListGridColumns( vari[0], this, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        // gridConfig.paging = {
        //     "enabled":  false,
        //     "pageSize": 8
        // };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e, true );
            $log.info( 'onContentReady', e );
            var dataGrid = getGridInstance(self.rskListGridContainer);
            if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0 && self.firstLoad) {
                self.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.selectedRskListRow;
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    if (e.component.getSelectedRowsData(0)[0]) {
                        self.setCurrentRecord(self.domain.currentGridResults[0]);
                    }
                } else if (lastSelectedRow) {
                    self.setCurrentRecord(lastSelectedRow);
                }
            }

            if (self.rskListGridData && self.rskListGridData.length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.rskMapSource) {
                        self.rskMapSource.filter(self.filter ? self.filter : null);
                        self.rskMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.domain.currentGridResults = self.rskMapSource.store() ? self.rskMapSource.store()._array.slice() : [];
                        if (newFilter || newSortOptions) {
                            self.rskMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.currentGridResults = items;
                                    if (self.domain.selectedRskListRow) {
                                        self.domain.currentRskRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedRskListRow);
                                        self.changeSelectedRow(false);
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            this.domain.allSelectedRskListRows = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // Double Click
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
                            self.setCurrentRecord(e.data);
                        }
                    }, 400);
                }
                self.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.rskListGridContainer, this.rskListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.rskListGridContainer, self.rskListGenericName, self.gridConfigList, self.vari[0]);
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
        };
        return gridConfig;
    }

    getDataAndGo(source) {
        super.getRskData( source ).then( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentRskRecordIndex = this.domain.currentGridResults.indexOf( source );
                this.domain.selectedRskListRow = this.domain.currentGridResults[this.domain.currentRskRecordIndex];
                this.setRskDataInScreen(data);
                this.navigateToIdentification();
            }
        } );
    }

    loadRskList (params) {
        this.domain.currentRskRecordIndex = 0;
        this.domain.query = params;
        this.dataService.queryRskList( params )
            .then( data => {
                $log.info( 'loadRskList Received: ', data );
                if ( data.data.message ) {
                    this.showWarningMessage(data.data.message);
                } else {
                    $log.info( "loadRskList.messageType: " + data.data.messageType );
                    this.rskListGridData = data.data.rskResultDTOList ? data.data.rskResultDTOList : [];
                    this.buildAdditionalGridColumns(this);
                    this.firstLoad = true;
                    this.domain.originalRskGridData = this.rskListGridData;
                    this.rskMapSource = new DevExpress.data.DataSource( {
                        "store":    this.rskListGridData,
                        "paginate": false,
                        "pageSize": 8
                    } );
                    this.domain.currentGridResults = this.rskListGridData;
                    this.domain.currentRskRecordIndex = 0;
                    this.domain.selectedRskListRow = this.rskListGridData[0];
                    this.domain.setHeaderInfo(this.domain.selectedRskListRow);
                    this.updateColumns(params.showLine, this.vari);
                    if (this.rskListGridData && this.rskListGridData.length == 1 && params.previewQuery != true) {
                        this.getDataAndGo(this.domain.selectedRskListRow);
                    }
                }
            } );
    }

    updateColumns(showDetailed, vari) {
        this.domain.showDetailed = showDetailed;
        let datagrid = getGridInstance(this.rskListGridContainer);
        datagrid.beginUpdate();
        let detailedColumns = this.rskListService.getDetailedPartListGridColumns(vari[0], this, this.$compile);
        if (this.rskListGridConfig && this.rskListGridConfig.columns) {
            for (let column of this.rskListGridConfig.columns) {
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

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadRskList( params );
        }
    }

    changeSelectedRow (preserve) {
        let dataGrid = getGridInstance( this.rskListGridContainer );
        if (dataGrid) {
            if (dataGrid.pageSize() != 8) {
                dataGrid.pageSize(8);
            }
            if (this.domain.allSelectedRskListRows && this.domain.allSelectedRskListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedRskListRows, preserve );
            } else {
                dataGrid.selectRows( this.domain.selectedRskListRow, preserve );
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRskRecordIndex);
        }
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
        }
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance( self.rskListGridContainer );
        let addon = [];
        if (self.rskListGridData && self.rskListGridData[0] && self.rskListGridData[0].additionalFields) {
            addon = self.rskListGridData[0].additionalFields;
        }

        let columns = self.rskListService.getListGridColumns(this.vari[0], this, this.$compile);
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
    }

    getRiskRatioColor(row, rpn) {
        if (row && row.riskPriorityExtrThres && row.riskPriorityHighThres
                && row.riskPriorityMedThres
                && row.riskPriorityExtrColor && row.riskPriorityHighColor
                && row.riskPriorityMedColor && row.riskPriorityLowColor) {
            if (rpn >= row.riskPriorityExtrThres) {
                return row.riskPriorityExtrColor;
            } else if (rpn >= row.riskPriorityHighThres && rpn < row.riskPriorityExtrThres) {
                return row.riskPriorityHighColor;
            } else if (rpn >= row.riskPriorityMedThres && rpn < row.riskPriorityHighThres) {
                return row.riskPriorityMedColor;
            } else if (rpn < row.riskPriorityMedThres) {
                return row.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    setBackgroundColorForScheduleStatus(scheduleStatus) {
        switch (scheduleStatus) {
            case 'Green':
                return 'tip-green-background rsk-schedule-status';
            case 'Yellow':
                return 'tip-yellow-background rsk-schedule-status';
            case 'Red':
                return 'tip-red-background-dropdown rsk-schedule-status';
            default:
                return 'rsk-schedule-status';
        }
    }
}

export default RskListController;
