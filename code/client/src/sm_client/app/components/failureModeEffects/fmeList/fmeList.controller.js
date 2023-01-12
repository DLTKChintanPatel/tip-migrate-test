// LINT_TAG 57129AF28445550C8E33F66333AA313EB549F014125B5987296A773C88A2EA3A
'use strict';
import $log from 'hlog';
import FailureModeEffectsController from '../failureModeEffects.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid } from '../../grid/grid.controller';

class FmeListController extends FailureModeEffectsController {
    constructor ( fmeListService, failureModeEffectsService, dataService, failureModeEffectsDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, $compile) {
        super( 'fmeList', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.fmeListService = fmeListService;
        this.fmeListGridContainer = this.enums.FAILURE_MODE_EFFECTS_LIST_GRID_CONTAINER;
        this.fmeListGenericName = this.enums.FAILURE_MODE_EFFECTS_LIST_GRID_GENERIC_NAME;
        this.fmeListgridCanEdit = false;
        this.$compile = $compile;
        this.firstLoad = true;
        this.fmeListGridData = [];
        this.fmeMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;

        // $log.info("autoload: ", this.autoload);
        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };
        this.queryArg = {
            "queryType":    'FME',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadFmeList,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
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
            this.fmeListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                this.fmeListGridConfig = this.getListGridConfig(this.vari);
            } );
        }

        if (this.passedQuery) {
            this.loadFmeList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.fmeListGridData = angular.copy(this.domain.originalFmeGridData);
            this.fmeMapSource = new DevExpress.data.DataSource( {
                "store":    this.fmeListGridData.slice(),
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                this.buildAdditionalGridColumns(this);
            }, 0);
            this.domain.currentGridResults = this.fmeListGridData;
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', () => {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", this.queryArg );
        } );

        $scope.$on( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.changeSelectedRow(false);
            this.subscribeForRecordLockNotification();
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedFmeListRow ) {
            this.setCurrentRecord( this.domain.selectedFmeListRow );
        }
        this.domain.currentTab = this.name;
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.fmeListService.getListGridColumns( vari[0], this, this.$compile );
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
            var dataGrid = getGridInstance(self.fmeListGridContainer);
            if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0 && self.firstLoad) {
                self.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.selectedFmeListRow;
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

            if (self.fmeListGridData && self.fmeListGridData.length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.fmeMapSource) {
                        self.fmeMapSource.filter(self.filter ? self.filter : null);
                        self.fmeMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.domain.currentGridResults = self.fmeMapSource.store() ? self.fmeMapSource.store()._array.slice() : [];
                        if (newFilter || newSortOptions) {
                            self.fmeMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.currentGridResults = items;
                                    if (self.domain.selectedFmeListRow) {
                                        self.domain.currentFmeRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedFmeListRow);
                                        self.changeSelectedRow(false);
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            this.domain.allSelectedFmeListRows = e.selectedRowsData;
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
                            if (self.userData.restrictSupplier) {
                                self.getDefaultContacts(e.data);
                            }
                        }
                    }, 400);
                }
                self.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.fmeListGridContainer, this.fmeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.fmeListGridContainer, self.fmeListGenericName, self.gridConfigList, self.vari[0]);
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
        super.getFmeData( source ).then( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentFmeRecordIndex = this.domain.currentGridResults.indexOf( source );
                this.domain.selectedFmeListRow = this.domain.currentGridResults[this.domain.currentFmeRecordIndex];
                this.setFmeDataInScreen(data);
                this.navigateToIdentification();
            }
        } );
    }

    loadFmeList (params) {
        this.domain.currentFmeRecordIndex = 0;
        this.domain.query = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.dataService.queryFmeList( params )
            .then( data => {
                $log.info( 'loadFmeList Received: ', data );
                if (data.data.message && !this.isMessageTypeInfo(data.data.message, data.data.messageType, this.messageDialogBoxService)) {
                    this.showWarningMessage(data.data.message);
                } else {
                    $log.info( "loadFmeList.messageType: " + data.data.messageType );
                    this.fmeListGridData = data.data.fmeResultDTOList ? data.data.fmeResultDTOList : [];
                    this.buildAdditionalGridColumns(this);
                    this.firstLoad = true;
                    this.domain.originalFmeGridData = this.fmeListGridData;
                    this.fmeMapSource = new DevExpress.data.DataSource( {
                        "store":    this.fmeListGridData,
                        "paginate": false,
                        "pageSize": 8
                    } );
                    this.domain.currentGridResults = this.fmeListGridData;
                    this.domain.currentFmeRecordIndex = 0;
                    this.domain.selectedFmeListRow = this.fmeListGridData[0];
                    this.domain.setHeaderInfo(this.domain.selectedFmeListRow);
                    this.updateColumns(params.showLine, this.vari);
                    if (this.fmeListGridData && this.fmeListGridData.length == 1 && params.previewQuery != true) {
                        this.getDataAndGo(this.domain.selectedFmeListRow);
                    }
                }
            } );
    }

    updateColumns(showDetailed, vari) {
        this.domain.showDetailed = showDetailed;
        let datagrid = getGridInstance(this.fmeListGridContainer);
        datagrid.beginUpdate();
        let summaryColumns = this.fmeListService.getSummaryPartListGridColumns(vari[0], this, this.$compile);
        let detailedColumns = this.fmeListService.getDetailedPartListGridColumns(vari[0], this, this.$compile);
        let allColumns = summaryColumns.slice();
        if (showDetailed) {
            allColumns.splice(allColumns.length, 0, ...detailedColumns);
        }
        datagrid.option('columns', allColumns);
        datagrid.endUpdate();
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadFmeList( params );
        }
    }

    changeSelectedRow (preserve) {
        let dataGrid = getGridInstance( this.fmeListGridContainer );
        if (dataGrid) {
            if (dataGrid.pageSize() != 8) {
                dataGrid.pageSize(8);
            }
            if (this.domain.allSelectedFmeListRows && this.domain.allSelectedFmeListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedFmeListRows, preserve );
            } else {
                dataGrid.selectRows( this.domain.selectedFmeListRow, preserve );
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentFmeRecordIndex);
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
        let dataGrid = getGridInstance( self.fmeListGridContainer );
        let addon = [];
        if (self.fmeListGridData && self.fmeListGridData[0] && self.fmeListGridData[0].additionalFields) {
            addon = self.fmeListGridData[0].additionalFields;
        }

        let columns = self.fmeListService.getListGridColumns(this.vari[0], this, this.$compile);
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

    getRpnColor(row, rpn) {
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
                return 'tip-green-background fme-schedule-status';
            case 'Yellow':
                return 'tip-yellow-background fme-schedule-status';
            case 'Red':
                return 'tip-red-background-dropdown fme-schedule-status';
            default:
                return 'fme-schedule-status';
        }
    }
}

export default FmeListController;
