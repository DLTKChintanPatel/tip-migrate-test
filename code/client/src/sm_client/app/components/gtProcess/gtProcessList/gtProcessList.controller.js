// LINT_TAG 9E9FD2F5492A93CABD15168E024D548DCED69AC11C85C484618A510661B36CBB
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessListController extends GtProcessController {
    constructor ( gtProcessListService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, notificationService) {
        super("gtProcessList", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.gtProcessListService = gtProcessListService;
        this.timeout = $timeout;

        this.gtProcessGridContainer = this.enums.GT_PROCESS_LIST_GRID_CONTAINER;
        this.gtProcessGenericName = this.enums.GT_PROCESS_LIST_GENERIC_NAME;

        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];

        this.getStockRoomLocation();

        this.gtype = this.userData.gtData.gtype;
        this.stockRoom = this.userData.gtData.stockRoom;

        this.addCol = {};
        this.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.gtype,
            "stockroom":      this.stockRoom,
            "gtTypeList":     this.gtTypeList,
            "stockroomList":  this.stockroomList,
            "gtTypeLabel":    'GTYPE',
            "stockroomLabel": 'STOCK_ROOM'
        };
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.addCol.scheduledAssetsOnly = {
            "display": true,
            "label":   'SCHEDULED_ASSETS_ONLY',
            "val":     true
        };

        this.queryArg = {
            "queryType":    'GT_PR',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadGTProcessGrid,
            "autoLoad":     (this.domain.gtProcessListGridData ? false : true),
            "ctx":          this,
            "addCol":       this.addCol
        };

        this.domain.gtMapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.gtProcessListGridData,
            "paginate": false
        } );

        var self = this;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processList tip:logout", event );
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

        $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        this.gtProcessGridConfig = this.getGridConfig(this);
        this.userData = this.dataService.getUser().getUserData();

        $log.info("gtProcessListController userData: ", this.userData);

        this.init();
    }

    init() {
        super.initialize();
        if ( this.userData.gtData && this.userData.gtData.gtPwadmin) {
            this.initialLoad(this);
        }
    }

    initialLoad() {
        $log.info("initialLoad");
        this.buildProcessChoices(this);
        if (this.userData.gtData.gtPwadmin.allowCalibrationInspection == 'T') {
            this.buildCalStatusChoices(this);
        }
        if (this.userData.gtData.gtPwadmin.allowPreventMaint == 'T') {
            this.buildPmStatusChoices(this);
            this.buildPmTypeChoices(this);
        }
        this.timeout(() => {
            this.changeProcessChoice();
        }, 0);
    }

    getStockRoomLocation () {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList = [];
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getToolTypeToStockRoom(request).then(data => {
            if (data.data.message) {
                this.$state.go('error', { "data": data.data.message });
            } else {
                this.gtStockRoomListWithDups = data.data.gtAccess; // list of AcGtAccess records
                this.stockRoomMap = {};
                for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                    let key = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                    if (!this.stockRoomMap[key]) {
                        this.stockRoomMap[key] = [];
                        gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    } else {
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    }
                }
                for (let i = 0; i < gtStockRoomList.length; i++) {
                    let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                    gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
                }
                this.gtStockRoomList = gtStockRoomList;
                for (let item of this.gtStockRoomList) {
                    if (this.gtTypeList.indexOf(item.gtype) == -1) {
                        this.gtTypeList.push(item.gtype);
                    }
                    if (this.stockroomList.indexOf(item.stockRoom) == -1) {
                        this.stockroomList.push(item.stockRoom);
                    }
                }
            }
        });
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.gtProcessGridContainer);
        let columns = this.gtProcessListService.getGtProcessListColumns( self.vari[0] );
        this.getAdditionalGridColumns(dataGrid, this.domain.gtProcessListGridData, columns, []);
    }

    buildProcessChoices(self) {
        let lang = self.vari[0];
        self.domain.processChoices = [];
        for (let i = 0; i < self.enums.gtProcessChoice.length; i++) {
            if (self.enums.gtProcessChoice[i].key == 'C' && self.userData.gtData.gtPwadmin.allowCalibrationInspection == 'T') {
                let entry = {};
                entry.id = self.enums.gtProcessChoice[i].key;
                entry.name = lang[self.enums.gtProcessChoice[i].display];
                self.domain.processChoices.push(entry);
                if (!self.domain.processChoice) {
                    self.domain.processChoice = 'C';
                }
            }
            if (self.enums.gtProcessChoice[i].key == 'P' && self.userData.gtData.gtPwadmin.allowPreventMaint == 'T') {
                let entry = {};
                entry.id = self.enums.gtProcessChoice[i].key;
                entry.name = lang[self.enums.gtProcessChoice[i].display];
                self.domain.processChoices.push(entry);
                if (!self.domain.processChoice) {
                    self.domain.processChoice = 'P';
                }
            }
        }
    }

    buildCalStatusChoices(self) {
        let lang = self.vari[0];
        self.domain.calStatusChoices = [];
        for (let i = 0; i < self.enums.gtCalibrationChoice.length; i++) {
            let entry = {};
            entry.id = self.enums.gtCalibrationChoice[i].key;
            entry.name = lang[self.enums.gtCalibrationChoice[i].display];
            self.domain.calStatusChoices.push(entry);
        }
        if (!self.domain.calStatus) {
            self.domain.calStatus = 'W';
        }
    }

    buildPmStatusChoices(self) {
        let lang = self.vari[0];
        self.domain.pmStatusChoices = [];
        for (let i = 0; i < self.enums.gtPmChoice.length; i++) {
            let entry = {};
            entry.id = self.enums.gtPmChoice[i].key;
            entry.name = lang[self.enums.gtPmChoice[i].display];
            self.domain.pmStatusChoices.push(entry);
        }
        if (!self.domain.pmStatus) {
            self.domain.pmStatus = 'W';
        }
    }

    buildPmTypeChoices(self) {
        let lang = self.vari[0];
        self.domain.pmTypeChoices = [];
        for (let i = 0; i < self.enums.gtPmType.length; i++) {
            let entry = {};
            entry.id = self.enums.gtPmType[i].key;
            entry.name = lang[self.enums.gtPmType[i].display];
            self.domain.pmTypeChoices.push(entry);
        }
        if (!self.domain.pmTypes) {
            self.domain.pmTypes = [
                'New Article',
                'Weekly',
                'Monthly',
                'Quarterly',
                'Semi-Annual',
                'Annual',
                'Uses',
                'Interval'
            ];
        }
    }

    changeProcessChoice() {
        if (this.domain.processChoice == 'C') {
            if (!this.domain.calStatus) {
                this.domain.calStatus = "W";
            }
            // fix columns
            // let grid = getGridInstance( this.gtProcessGridContainer );
            // grid.beginUpdate();
            // grid.columnOption( "pmType", "visible", false);
            // grid.columnOption( "commRefNum", "visible", false);
            // grid.columnOption( "pmDueDate", "visible", false);
            // grid.columnOption( "nextPmDate", "visible", false);
            // grid.columnOption( "crCalDueDate", "visible", true);
            // grid.columnOption( "nextCalDate", "visible", true);
            // grid.columnOption( "crSiteCode", "visible", true);
            // grid.columnOption( "calAdjReq", "visible", true);
            // grid.columnOption( "toolFamily", "visible", false);
            // grid.columnOption( "gtPmSn", "visible", false);
            // grid.columnOption( "modelNum", "visible", true);
            // grid.columnOption( "owningDepartment", "visible", true);
            // grid.endUpdate();
        }
        if (this.domain.processChoice == 'P') {
            if (!this.domain.pmStatus) {
                this.domain.pmStatus = 'W';
            }
            if (!this.domain.pmTypes) {
                this.domain.pmTypes = [
                    'New Article',
                    'Weekly',
                    'Monthly',
                    'Quarterly',
                    'Semi-Annual',
                    'Annual',
                    'Uses',
                    'Interval'
                ];
            }
            // fix columns
            // let grid = getGridInstance( this.gtProcessGridContainer );
            // grid.beginUpdate();
            // grid.columnOption( "pmType", "visible", true);
            // grid.columnOption( "commRefNum", "visible", true);
            // grid.columnOption( "pmDueDate", "visible", true);
            // grid.columnOption( "nextPmDate", "visible", true);
            // grid.columnOption( "crCalDueDate", "visible", false);
            // grid.columnOption( "nextCalDate", "visible", false);
            // grid.columnOption( "crSiteCode", "visible", false);
            // grid.columnOption( "calAdjReq", "visible", false);
            // grid.columnOption( "toolFamily", "visible", true);
            // grid.columnOption( "gtPmSn", "visible", true);
            // grid.columnOption( "modelNum", "visible", false);
            // grid.columnOption( "owningDepartment", "visible", false);
            // grid.endUpdate();
        }
    }

    getGridConfig(self) {
        $log.info("getGridConfig");
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.gtProcessListService.getGtProcessListColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paginate = false;
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            var dataGrid = getGridInstance( this.gtProcessGridContainer );

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = self.domain.gtSelectRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                self.domain.gtSelectRow = e.component.getSelectedRowsData( 0 )[0];
            }

            self.domain.gtMapSource.filter( filter ? filter : null );
            self.domain.gtMapSource.sort( sortOptions ? sortOptions : null );

            self.domain.currentGtGridResults = self.domain.gtMapSource.store()._array.slice();

            if ( filter || sortOptions ) {
                self.domain.gtMapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentGtGridResults = items;
                        self.domain.currentGtRecordIndex = self.domain.currentGtGridResults.indexOf(self.domain.gtSelectRow);
                    } );
            } else {
                self.domain.currentGtRecordIndex = self.domain.currentGtGridResults.indexOf(self.domain.gtSelectRow);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.domain.allSelectedListRows = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    self.listGridSelect(e.data, true);
                    //self.scope.$emit("DM_Record_Selected", e.data, true);
                } else {
                    this.clickTimer = setTimeout(function () {
                        // console.log('single');
                        self.listGridSelect(e.data, false);
                        //self.scope.$emit("DM_Record_Selected", e.data, false);
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
            // if ( e.key ) {
            //     self.domain.gtSelectRow = e.key;
            //     //self.navigateToTab();
            //     //this.$scope.$parent.vm.userSelectedGtRow();
            // }
            // self.listGridSelect(e.data, true);
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gtProcessGridContainer, this.gtProcessGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gtProcessGridContainer, this.gtProcessGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    loadGTProcessGrid(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        params.radioChoice = this.domain.processChoice;
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        this.domain.lastQuery = params;
        if (qsource == 'QB' && this.userData && this.userData.gtData) {
            params.stockRoom = this.userData.gtData.stockRoom;
            params.toolType = this.userData.gtData.gtype;
        }
        params.scheduledAssetsOnly = lodash.get(this.addCol, 'scheduledAssetsOnly.val', true);
        let self = this;
        this.gtProcessListService.queryGtProcessList(params).then( data => {
            $log.info("queryGtProcess", data);
            if ( data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.messageDialogBoxService)) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element( '#warningMessGtList' ).modal( 'show' );
            } else {
                self.domain.gtProcessListGridData = data.records;
                for (let item of self.domain.gtProcessListGridData) {
                    item.startDate = self.frmtDateToDate(item.startDate);
                    item.pmDueDate = self.frmtDateToDate(item.pmDueDate);
                    item.nextPmDate = self.frmtDateToDate(item.nextPmDate);
                    item.crCalDueDate = self.frmtDateToDate(item.crCalDueDate);
                    item.nextCalDate  = self.frmtDateToDate(item.nextCalDate);
                    item.completeDate = self.frmtDateToDate(item.completeDate);
                }
                this.domain.currentProcessChoice = this.domain.processChoice;
                self.domain.gtMapSource = new DevExpress.data.DataSource( {
                    "store":    self.domain.gtProcessListGridData,
                    "paginate": false
                } );
                if ( self.domain.gtProcessListGridData.length > 0 ) {
                    self.domain.gtSelectRow = null;
                    self.domain.currentGtRecordIndex = 0;
                    this.listGridSelect(self.domain.gtProcessListGridData[0], false);
                }
                self.timeout(() => {
                    self.buildAdditionalGridColumns();
                }, 100);
            }
        });
    }

    listGridSelect(rowData, navigateToPage) {
        $log.info('listGridSelect', rowData);
        if (rowData) {
            self = this;
            if (this.domain.currentGtGridResults && this.domain.currentGtGridResults.length > 0) {
                this.domain.currentGtRecordIndex = this.domain.currentGtGridResults.indexOf(rowData);
            }
            this.domain.gtSelectRow = rowData;
            // this.domain.gtSelectRow = this.domain.currentGtGridResults[this.domain.currentGtRecordIndex];
            // self.domain.setSelectedListRow(rowData);
            self.changeSelectedRow();
            // self.domain.setNcType({});

            let request = {
                "businessUnit": self.userData.businessUnit,
                "gtsn":         rowData.gtsn,
                "gtype":        rowData.gtype,
                "status":       self.domain.calStatus,
                "stockRoom":    rowData.stockRoom
            };
            this.dataService.getgtProcessData(request)
                .then(data => {
                    $log.info("getgtProcessData: ", data);
                    if ( data.data.message ) {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        angular.element( '#warningMessGtList' ).modal( 'show' );
                    } else {
                        self.domain.selectedGtProcessData = data.data;
                        self.domain.gtCalRecord = data.data.gtCalRecord;

                        //self.domain.toolCriteria = data.data.toolCriteria;
                        self.domain.setToolCriteria(data.data.toolCriteria);
                        self.domain.setOperationStatusList(data.data.operationStatusList);
                        self.domain.gtToolUsageData = data.data.gtToolUsage == null ? [] : data.data.gtToolUsage;
                        self.domain.gtCritRequiredTools = data.data.requiredTools == null ? [] : data.data.requiredTools;
                        // super.setHeaderInfo(data.data.ncRecord, this.parentScope);
                        if (navigateToPage) {
                            //self.navigateToIdentification();
                            this.navigateToState('app.gtprocess.gtprocessident');
                        }
                    }
                });
        }
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gtProcessGridContainer );
        dataGrid.selectRows( [ this.domain.gtSelectRow ], false );
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("app.gtprocess")) {
                    this.clearStatusList();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
        }
        return doLogout;
    }
}

export default GtProcessListController;
