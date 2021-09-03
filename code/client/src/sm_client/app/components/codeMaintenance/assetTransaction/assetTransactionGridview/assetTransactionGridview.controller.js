// LINT_TAG A8134E30DB1874ECF43728F23CECEB655F57572EEA27463765F02D76B778B257
'use strict';
import $log from 'hlog';
import AssetTransactionController from '../assetTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetTransactionGridViewController extends AssetTransactionController {
    constructor(assetTransactionGridViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionGridViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionGridViewService = assetTransactionGridViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;

        this.gridListContainer = this.enums.GT_ASSET_TRANS_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_ASSET_TRANS_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        this.queryArg = {
            "queryType":    'GT_AT',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadGTAssetTransData,
            "autoLoad":     true,
            "ctx":          this
        };

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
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
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady( e, true );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', e.component);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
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
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadGTAssetTransData(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        if (params && this.userData && this.userData.gtData) {
            params.type = this.userData.gtData.gtype;
            params.skippable = this.userData.gtData.stockRoom;
            //this.assetTransactionGridViewService.queryGtAssetTrans(params).then(data => {
            this.dataService.queryGtAssetTrans(params).then(result => {
                $log.info("queryGtAssetTrans result: ", result);
                let data = result.data;
                if (data.message && data.messageType != "INFO") {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningAssetTransList').modal('show');
                } else {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningAssetTransList').modal('show');
                    }
                    this.domain.originalGridData = data.records;
                    for (let item of this.domain.originalGridData) {
                        item.outDate = this.frmtDateToDate(item.outDate);
                        item.inDate = this.frmtDateToDate(item.inDate);
                        item.dueDate = this.frmtDateToDate(item.dueDate);
                        item.contractAuthDate = this.frmtDateToDate(item.contractAuthDate);
                        item.contractDate = this.frmtDateToDate(item.contractDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.routingListGridData = this.domain.originalGridData;
                    this.domain.mapSource = new DevExpress.data.DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });
                }
            });
        }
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
                "dataField": 'gtype',
                "caption":   lang.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.ASSET_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'inToolType',
                "caption":   lang.IN_ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'outToolType',
                "caption":   lang.OUT_ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumStatus',
                "caption":   lang.TRANSACTION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'outDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_CHECKED_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'inDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_CHECKED_IN
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployee',
                "caption":   lang.IN_EMP
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployeeWorkShift',
                "caption":   lang.IN_EMP_WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployee',
                "caption":   lang.OUT_EMP
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeWorkShift',
                "caption":   lang.OUT_EMP_WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeSupervisor',
                "caption":   lang.OUT_EMP_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang.OUT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'inStockRoom',
                "caption":   lang.IN_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'outLocation',
                "caption":   lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'inLocation',
                "caption":   lang.IN_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_EXPECTED_RETURN
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'parentToolNum',
                "caption":   lang.PARENT_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'vNumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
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
                "dataField": 'releaseNum',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryLocContact',
                "caption":   lang.IN_PRIMARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryLocContact',
                "caption":   lang.IN_SECONDARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateLocContact',
                "caption":   lang.IN_ALTERNATE_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryGtLocContact',
                "caption":   lang.IN_PRIMARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryGtLocContact',
                "caption":   lang.IN_SECONDARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateGtLocContact',
                "caption":   lang.IN_ALTERNATE_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryLocContact',
                "caption":   lang.OUT_PRIMARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryLocContact',
                "caption":   lang.OUT_SECONDARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateLocContact',
                "caption":   lang.OUT_ALTERNATE_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryGtLocContact',
                "caption":   lang.OUT_PRIMARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryGtLocContact',
                "caption":   lang.OUT_SECONDARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateGtLocContact',
                "caption":   lang.OUT_ALTERNATE_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang.OWNING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDoc',
                "caption":   lang.AUTHORIZING_DOCUMENT_NO
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'contractDate',
                "dataType":  'date',
                "caption":   lang.DATE_CONTRACT_POSTED
            },
            {
                "alignment": 'center',
                "dataField": 'receivingDocument',
                "caption":   lang.RECEIVING_DOCUMENT
            }
        ];
        return columns;
    }
}

export default AssetTransactionGridViewController;
