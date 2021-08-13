// LINT_TAG B2E31391918ABA2AAB4D42D6F8B3C540704C0D1D3D014B074F9517180A4DBCDF
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class GTMasterGridViewController extends GTMasterController {
    constructor(gtMasterGridViewService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterGridViewService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterGridViewService = gtMasterGridViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        this.findFormLoaded = {};
        this.getGtType();
        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.GT_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GT_MASTER_LIST_PIVOT_GENERIC_NAME;

        this.getStockRoomLocation();

        this.domain.addCol = {};
        this.domain.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.userData.gtData.gtype,
            "stockroom":      this.userData.gtData.stockRoom,
            "gtTypeList":     this.gtTypeList,
            "stockroomList":  this.stockroomList,
            "gtTypeLabel":    'GTYPE',
            "stockroomLabel": 'STOCK_ROOM'
        };
        this.domain.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };

        this.domain.queryArg = {
            "queryType":    'GT_MS',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadGTMasterData,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.domain.addCol
        };

        let self = this;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        if ($stateParams.refreshData) {
            this.domain.queryArg.autoLoad = false;
            this.loadGTMasterData(this.domain.lastQuery);
        }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.domain.queryArg);
        });

        this.timeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }

    getStockRoomLocation () {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList = [];
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getToolTypeToStockRoom(request)
            .then(data => {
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

    //     loadAllGtAccessTypeOnceToCheckAccess() {
    //     this.gtMenuItemArray = [];
    //     let menuAccessArray = [];
    //     this.gtStockRoomList.forEach((stockRel) =>{
    //         menuAccessArray.push(this.getGtMenuItemAccess(stockRel));
    //     });
    //     let self = this;
    //     Promise.all( menuAccessArray ).then( function () {
    //         if (self.gtMenuItemArray.length > 0) {
    //             self.disableGT = false;
    //         } else {
    //             self.disableGT = true;
    //         }
    //     } );
    // }

    // getGtMenuItemAccess(selectedStockRoom) {
    //     var deferred = this.$q.defer();
    //     let request = {
    //         "businessUnit": this.userData.businessUnit,
    //         "gtsnGroup":    selectedStockRoom.gtsnGroup
    //     };
    //     return this.dataService.getGtMenuItemAccess(request)
    //         .then(data => {
    //             if (!data.data.message && Object.keys(data.data.menuItemAccess).length > 0) {
    //                 this.gtMenuItemArray.push(data.data.menuItemAccess);
    //             }
    //             deferred.resolve([]);
    //         });
    // }

    // loadMenuItemAccessByStockRoom(updateGtFlag = false) {
    //     if (this.selectedStockRoom) {
    //         this.userData.gtData.gtype = this.selectedStockRoom.gtype;
    //         this.userData.gtData.stockRoom = this.selectedStockRoom.stockRoom;
    //         // this.userData.gtData.gtTypeDesc = this.selectedStockRoom.gtTypeDesc;
    //         // this.userData.gtData.stockRoomDesc = this.selectedStockRoom.stockRoomDesc;
    //         // this.userData.gtData.gtPwadmin = null;
    //         this.updateMenuAccessMapForGt(this.selectedStockRoom, updateGtFlag);
    //     }
    // }

    queryGtMaster(params) {
        return this.dataService.queryGtMaster( params ).then( result => result.data );
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            var keys = e.component.getSelectedRowKeys();
            self.domain.multipleSelectedRecords = null;
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                    self.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                } else {
                    e.component.selectRows(self.domain.currentSelectedRecord, false);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(function (items) {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.multipleSelectedRecords = e.selectedRowsData;
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            self.selectedGtMasters = e.selectedRowsData;
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    self.navToListTab();
                } else {
                    // let params={
                    //     toolNum:e.data.toolNum,
                    //     businessUnit: this.userData.businessUnit
                    // };
                    // this.getgtMasterRevisiomHistory(params)
                    // .then(data=>{
                    //     if(data.message){
                    //         this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    //         angular.element('#warningMessGTMasterQuery').modal('show');
                    //     }
                    //     else{
                    //         this.domain.RevisionHistoryData = data.gtMasterHistList;
                    //         this.domain.currentRecordIndex = null;
                    //         this.domain.currentSelectedRecord = null;
                    //         //this.navToListTab();
                    //     }
                    // })
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);

            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.refreshList();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);

            // Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, self.pivotGridContainer);
        };
        return gridConfig;
    }
    getgtMasterRevisiomHistory(req) {
        return this.dataService.getgtMasterRevisiomHistory(req).then(result=>result.data);
    }
    navToListTab() {
        this.$state.go('app.gtmaster.gtmasteridentification');
    }

    loadGTMasterData(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        let self = this;
        if (params && this.userData && this.userData.gtData) {
            if (qsource == 'QB') {
                params.stockRoom = this.userData.gtData.stockRoom;
                params.toolType = this.userData.gtData.gtype;
            }
            this.domain.lastQuery = params;
            this.queryGtMaster(params).then(data => {
                $log.info("f results: ", data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                    self.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    self.pivotGridConfig = {};
                    self.loadPivotGrid = false;
                    this.loadGTAssetTransData(params);
                    self.domain.originalGridData = data.gtMasterResponseList;
                    for (let item of self.domain.originalGridData) {
                        item.dateModified = self.frmtDateToDate(item.dateModified);
                        item.lastActivityDate = self.frmtDateToDate(item.lastActivityDate);
                        item.lastCalDate = self.frmtDateToDate(item.lastCalDate);
                        item.calDueDate = self.frmtDateToDate(item.calDueDate);
                        item.purchaseDate  = self.frmtDateToDate(item.purchaseDate);
                        item.contractAuthDate = self.frmtDateToDate(item.contractAuthDate);
                        item.contractPostDate = self.frmtDateToDate(item.contractPostDate);
                        item.invDate = self.frmtDateToDate(item.invDate);
                        item.invRefDocDate = self.frmtDateToDate(item.invRefDocDate);
                        item.invPostDate = self.frmtDateToDate(item.invPostDate);
                        item.dateService = self.frmtDateToDate(item.dateService);
                        item.dueDate = self.frmtDateToDate(item.dueDate);
                        item.freqChangeDate = self.frmtDateToDate(item.freqChangeDate);
                        item.recalcCalStatusDate = self.frmtDateToDate(item.recalcCalStatusDate);
                        item.pmDueDate = self.frmtDateToDate(item.pmDueDate);
                    }
                    self.domain.currentRecordIndex = null;
                    self.domain.currentSelectedRecord = null;
                    self.routingListGridData = this.domain.originalGridData;
                    this.domain.mapSource = new DevExpress.data.DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });
                    let dataGrid = getGridInstance(self.gridListContainer);
                    dataGrid.refresh();
                    this.populateGtMasterDescList();
                    self.timeout(() => {
                        self.loadPivotGrid = true;
                        self.setPivotGridConfig();
                    }, 100);
                }
            });
        }
    }

    loadGTAssetTransData(params) {
        params.type = params.gtType;
        params.skippable = params.stockroom;
        // params.type = this.userData.gtData.gtype;
        // params.skippable = this.userData.gtData.stockRoom;
        //this.gtMasterViewTransactionService.queryGtAssetTrans(params).then(data => {
        this.dataService.queryGtAssetTrans(params).then( result => {
            $log.info("queryGtAssetTrans result: ", result);
            let data = result.data;
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessGTMasterQuery').modal('show');
            } else {
                this.domain.viewTransactionListGridData = data.records;
            }
        });
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.TOOL_IDENTITY
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATE_NO
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.DATE_LAST_ACTIVE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   lang.MANUFACTURER_SERIAL_NO
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.CURRENT_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "caption":   lang.DATE_LAST_CALIBRATION,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   lang.TOTAL_USES_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'calUses',
                "caption":   lang.USES_SINCE_LAST_CALIBRATION_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   lang.CALIBRATE_INTERNAL_EXTERNAL
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STANDARD_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.STATUS_REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.STATUS_REVISED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeDate',
                "caption":   lang.DATE_STATUS_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'cmsNumber',
                "caption":   lang.CMS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   lang.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'environmentNum',
                "caption":   lang.ENVIRONMENT_NO
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumCost',
                "caption":   lang.TOOL_NUMBER_COST
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   lang.LAST_CALIBRATED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'delinqNoticeSent',
                "caption":   lang.DELINQUENCY_NOTICE_SENT
            },
            {
                "alignment": 'center',
                "dataField": 'delinqNoticeDate',
                "caption":   lang.DATE_DELINQUENCY_NOTICE_SENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'purchaseDate',
                "caption":   lang.DATE_PURCHASED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   lang.MODEL_NO
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   lang.RANGE
            },
            {
                "alignment": 'center',
                "dataField": 'accuracy',
                "caption":   lang.ACCURACY
            },
            {
                "alignment": 'center',
                "dataField": 'subdivided',
                "caption":   lang.SUB_DIVIDED
            },
            {
                "alignment": 'center',
                "dataField": 'wearTolerrance',
                "caption":   lang.WEAR_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   lang.FIXED_ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyCode',
                "caption":   lang.FEDERAL_SUPPLY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClass',
                "caption":   lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": '"natoStockroomNumber": ',
                "caption":   lang.N_STOCK_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang.OWINING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDoc',
                "caption":   lang.CONTRACT_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDate',
                "caption":   lang.CONTRACT_DATE_OF_AUTHORIZING_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'contractPostDate',
                "caption":   lang.DATE_CONTRACT_POSTED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'invDate',
                "caption":   lang.DATE_OF_INVENTORY,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'invRefDoc',
                "caption":   lang.INVENTORY_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'invRefDocDate',
                "caption":   lang.INVENTORY_DATE_OF_AUTHORIZING_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'invPostDate',
                "caption":   lang.DATE_INVENTORY_POSTED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'toolClass',
                "caption":   lang.TOOL_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'toolQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'loantype',
                "caption":   lang.UK_MD_LOAN_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'toolLimitationCode',
                "caption":   lang.TOOL_LIMITATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'owningDepartment',
                "caption":   lang.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateService',
                "caption":   lang.PLACED_IN_SERVICE
            },
            {
                "alignment": 'center',
                "dataField": 'vnumber',
                "caption":   lang.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'calibrationCost',
                "caption":   lang.CALIBRATION_COST
            },
            {
                "alignment": 'center',
                "dataField": 'useAsTstStation',
                "caption":   lang.USE_AS_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'testStationNum',
                "caption":   lang.TEST_STATION_NO
            },
            {
                "alignment": 'center',
                "dataField": 'invPostDate',
                "caption":   lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "caption":   lang.DATE_OF_EXPECTED_RETURN,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'freqChangeDate',
                "caption":   lang.DATE_FREQUENCY_CHANGED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.TOOL_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.ASSET_NUMBER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalDue',
                "caption":   lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT,
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalStatusDate',
                "caption":   lang.RECALCULATED_CALIBRATION_STATUS_DATE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_OR_FAIL
            },
            {
                "alignment": 'center',
                "dataField": 'primaryLocationContact',
                "caption":   lang.PRIMARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'secondaryLocationContact',
                "caption":   lang.SECONDARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'alternateLocationContact',
                "caption":   lang.ALTERNATE_LOCATION_CONTACT
            },
            // Duplicate Field Name
            // {
            //     "alignment": 'center',
            //     "dataField": 'toolNum',
            //     "caption":   lang.ASSET_NUMBER
            // },
            {
                "alignment": 'center',
                "dataField": 'gtPrimaryLocationContact',
                "caption":   lang.PRIMARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'gtSecondaryLocationContact',
                "caption":   lang.SECONDARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'otherStockroomNumber',
                "caption":   lang.ALTER_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityCode',
                "caption":   lang.TOOL_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'associatedTo',
                "caption":   lang.USED_ON
            },
            {
                "alignment": 'center',
                "dataField": 'storageType',
                "caption":   lang.STORAGE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "caption":   lang.PM_DUE_DATE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    openGtMassUpdateModal() {
        if (this.selectedGtMasters && this.selectedGtMasters.length) {
            angular.element("#gtMasterMassUpdateModal").modal('show');
        }
    }

    massUpdateClickOk() {
        if (this.massUpdatePartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', massUpdatePartNumber);
        }
        let params = {
            "selectedGtMasters": this.selectedGtMasters ? this.selectedGtMasters.map(gtMasters => {
                return {
                    "toolNum":      gtMasters.toolNum,
                    "businessUnit": gtMasters.businessUnit
                };
            }) : [],
            "owningContract":         this.massUpdateOwningContract,
            "contractAuthDoc":        this.massUpdateContractAuthDoc,
            "contractAuthDate":       this.massUpdateContractAuthDate,
            "owningOrganization":     this.massUpdateOwningOrganization,
            "location":               this.massUpdateLocation,
            "partNumber":             this.massUpdatePartNumber,
            "assetFamily":            this.massUpdateAssetFamily,
            "owningContractClean":    this.owningContractClean ? true : false,
            "contractAuthDocClean":   this.contractAuthDocClean ? true : false,
            "dateAuthDocClean":       this.dateAuthDocClean ? true : false,
            "customerClean":          this.customerClean ? true : false,
            "stockRoomLocationClean": this.stockRoomLocationClean ? true : false,
            "partNumClean":           this.partNumClean ? true : false,
            "assetFamilyClean":       this.assetFamilyClean ? true : false
        };

        this.massUpdateGtMaster(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let mapByGtMasterBU = {};
                for (let gtMaster of this.routingListGridData) {
                    mapByGtMasterBU[gtMaster.toolNum] = {};
                    mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit] = gtMaster;
                }
                for (let gtMaster of this.selectedGtMasters) {
                    if (mapByGtMasterBU[gtMaster.toolNum] && mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit]) {
                        let updatedGtMasters = mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit];
                        updatedGtMasters.owningContract = this.massUpdateOwningContract;
                        updatedGtMasters.contractAuthDoc = this.massUpdateContractAuthDoc;
                        updatedGtMasters.contractAuthDate = this.massUpdateContractAuthDate;
                        updatedGtMasters.owningOrganization = this.massUpdateOwningOrganization;
                        updatedGtMasters.location = this.massUpdateLocation;
                    }
                }
                this.clearMassUpdate();
            }
        }).catch(err => {
            this.clearMassUpdate();
        });
    }

    massUpdateGtMaster(params) {
        return this.dataService.massUpdateGtMaster(params).then(result => result.data);
    }

    clearMassUpdate() {
        this.massUpdateOwningContract = null;
        this.massUpdateContractAuthDoc = null;
        this.massUpdateContractAuthDate = null;
        this.massUpdateOwningOrganization = null;
        this.massUpdateLocation = null;
        this.massUpdatePartNumber = null;
        this.owningContractClean = false;
        this.contractAuthDocClean = false;
        this.dateAuthDocClean = false;
        this.customerClean = false;
        this.stockRoomLocationClean = false;
        this.partNumClean = false;
    }

    openContractFind () {
        this.findFormLoaded.contractFindForm = true;
        this.timeout(() => {
            openContractFindForm( this);
            angular.element( '#contractQuery' ).modal( 'show' );
        }, 0);
    }

    contractFindFormGridClickOK ( rowData ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.massUpdateOwningContract = rowData[0].contract;
    }

    openCustomerFindForm () {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            angular.element( '#customerQuery' ).modal( 'show' );
            openCustomerFindForm( this );
        }, 0);
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.massUpdateOwningOrganization = selectedRow[0].customer;
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.massUpdatePartNumber = selectedRow[0].partNumber;
    }

    openAssetFamilyFindForm () {
        this.findFormLoaded.assetFamilyFindForm = true;
        this.timeout(() => {
            angular.element( '#assetFamilyQuery' ).modal( 'show' );
            openAssetFamilyFindForm(this);
        }, 0);
    }

    assetFamilyFindFormGridClickOK(selectedRow) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].toolFamily) {
            this.massUpdateAssetFamily = selectedRow[0].toolFamily;
        }
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.loadGTMasterData(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.domain.originalGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.gridListContainer);
        let columns = this.getListGridColumns(this.vari[0]);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.domain.originalGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}

export default GTMasterGridViewController;
