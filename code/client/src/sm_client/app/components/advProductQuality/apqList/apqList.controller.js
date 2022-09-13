// LINT_TAG 45F0FB1D563AFBC2C811B54FE8CAC201837BB5D89702D631E415217B5E5EC476
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class ApqListController extends AdvProductQualityController {
    constructor ( apqListService, advProductQualityService, dataService, advProductQualityDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super( 'apqList', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
            this.domain.showTaskPlanningDetail = this.passedQuery.taskPlanQuery ? true : false;
        }

        this.apqListService = apqListService;
        this.apqListGridContainer = this.enums.ADV_PRODUCT_QUALITY_LIST_GRID_CONTAINER;
        this.apqListGenericName = this.enums.ADV_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME;
        this.apqListgridCanEdit = false;
        this.firstLoad = true;
        this.apqListGridData = [];
        this.apqMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;

        $log.info("autoload: ", this.autoload);

        this.addCol = {};
        this.addCol.showTaskPlanningDetail = {
            "display": true,
            "label":   'SHOW_TASK_PLANNING_DETAIL',
            "val":     this.domain.showTaskPlanningDetail
        };

        this.queryArg = {
            "queryType":    'APQ',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadApqList,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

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
            this.apqListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                this.apqListGridConfig = this.getListGridConfig(this.vari);
            } );
        }

        if (this.passedQuery) {
            this.loadApqList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.apqListGridData = this.domain.originalApqGridData;
            this.apqMapSource = new DevExpress.data.DataSource( {
                "store":    this.apqListGridData,
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                self.buildAdditionalGridColumns(self);
            }, 0);
            this.domain.currentGridResults = this.apqListGridData;
        } else {
            this.refreshData();
        }

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", self.queryArg );
        } );

        $scope.$on( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            self.changeSelectedRow(false);
            this.subscribeForRecordLockNotification();
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedApqListRow ) {
            this.setCurrentRecord( this.domain.selectedApqListRow );
        }
        this.domain.currentTab = this.name;
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqListService.getListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.paging = {
            "pageSize": 6
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e, true );
            $log.info( 'onContentReady', e );
            var dataGrid = getGridInstance(self.apqListGridContainer);
            if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0 && self.firstLoad) {
                self.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.selectedApqListRow;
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

            if (self.apqListGridData && self.apqListGridData.length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.apqMapSource) {
                        self.apqMapSource.filter(self.filter ? self.filter : null);
                        self.apqMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.domain.currentGridResults = self.apqMapSource.store() ? self.apqMapSource.store()._array.slice() : [];
                        if (newFilter || newSortOptions) {
                            self.apqMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.currentGridResults = items;
                                    if (self.domain.selectedApqListRow) {
                                        self.domain.currentApqRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedApqListRow);
                                        self.changeSelectedRow(false);
                                    }
                                });
                        }
                    }
                }
            } else {
                self.setCurrentRecord({});
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            this.domain.allSelectedApqListRows = e.selectedRowsData;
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
        };
        return gridConfig;
    }

    getDataAndGo(source) {
        super.getApqData( source ).then( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentApqRecordIndex = this.domain.currentGridResults.indexOf( source );
                this.domain.selectedApqListRow = this.domain.currentGridResults[this.domain.currentApqRecordIndex];
                this.setApqDataInScreen(data);
                this.navigateToIdentification();
            }
        } );
    }

    loadApqList (params) {
        this.domain.currentApqRecordIndex = 0;
        this.domain.query = params;
        params.showTaskPlanningDetail = this.queryArg.addCol.showTaskPlanningDetail.val;
        this.domain.showTaskPlanningDetail = params.showTaskPlanningDetail;
        this.domain.query.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.dataService.queryApqList( params )
            .then( data => {
                $log.info( 'loadApqList Received: ', data );
                if ( data.data.message && !this.isMessageTypeInfo(data.data.message, data.data.messageType, this.messageDialogBoxService)) {
                    this.showWarningMessage(data.data.message);
                } else {
                    $log.info( "loadApqList.messageType: " + data.data.messageType );
                    this.apqListGridData = data.data.apqResultDTOList ? data.data.apqResultDTOList : [];
                    this.buildAdditionalGridColumns(this);
                    this.firstLoad = true;
                    this.domain.originalApqGridData = this.apqListGridData;
                    this.apqMapSource = new DevExpress.data.DataSource( {
                        "store":    this.apqListGridData,
                        "paginate": false,
                        "pageSize": 8
                    } );
                    this.domain.currentGridResults = this.apqListGridData;
                    this.domain.currentApqRecordIndex = 0;
                    this.domain.selectedApqListRow = this.apqListGridData[0];
                    this.domain.setHeaderInfo(this.domain.selectedApqListRow);
                    if (this.apqListGridData && this.apqListGridData.length == 1 && params.previewQuery != true) {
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

    changeSelectedRow (preserve) {
        let dataGrid = getGridInstance( this.apqListGridContainer );
        if (dataGrid) {
            if (dataGrid.pageSize() != 6) {
                dataGrid.pageSize(6);
            }
            if (this.domain.allSelectedApqListRows && this.domain.allSelectedApqListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedApqListRows, preserve );
            } else {
                dataGrid.selectRows( this.domain.selectedApqListRow, preserve );
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentApqRecordIndex);
        }
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance( self.apqListGridContainer );
        let addon = [];
        if (self.apqListGridData && self.apqListGridData[0] && self.apqListGridData[0].additionalFields) {
            addon = self.apqListGridData[0].additionalFields;
        }

        let columns = self.apqListService.getListGridColumns(this.vari[0], self);
        let state = dataGrid.state();

        dataGrid.beginUpdate();
        if (self.domain.showTaskPlanningDetail) {
            self.addOrRemoveTaskPlanColumns(self, columns);
            columns = dataGrid.option("columns");
        }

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

    addOrRemoveTaskPlanColumns(self, columns) {
        let dataGrid = getGridInstance(self.apqListGridContainer);
        if (this.isNullOrUndefined(columns) || columns.length == 0) {
            columns = self.apqListService.getListGridColumns(self.vari[0]);
        }
        if (this.domain.showTaskPlanningDetail) {
            columns = columns.concat(self.apqListService.getTaskPlanColumns(self.vari[0], self));
        }

        let state = dataGrid.state();

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        dataGrid.refresh();
    }
}

export default ApqListController;
