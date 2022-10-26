// LINT_TAG 6C1800C728164EFF3D8D3E7E5A2787ABD4E812A35B6F4F5CD5365449627666B8
'use strict';
import $log from 'hlog';
import ViewTransactionsController from '../viewTransactions.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from './../../../grid/grid.controller';
import JsBarcode from 'jsbarcode';
//import 'html2pdf';
import { setupConditionFormat, openConditionFormat, formatGridRows } from "../../../common/conditionFormat/conditionFormat.controller";
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import moment from 'moment';
class ViewTransactionsListController extends ViewTransactionsController {
    constructor ( viewTransactionsListService, dataService, $state, viewtransactionsdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'viewTransactionsList', dataService, viewtransactionsdomain, viewTransactionsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.viewTransactionsListService = viewTransactionsListService;
        this.domain = viewtransactionsdomain;
        let self = this;
        this.domain.clear();
        this.formattingConditions = [];
        this.gridListContainer = this.enums.VIEW_TRANSACTIONS_GRID_LIST_CONTAINER;
        this.gridListGenericName = this.enums.VIEW_TRANSACTIONS_GRID_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.timeout = $timeout;
        this.queryArg = {
            "queryType":           'TCM_VIEW_TRANS',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.queryData,
            "autoLoad":            false,
            "ctx":                 this,
            //"addCol":              this.domain.addCol,
            "barCodeHandleMethod": this.barCodeHandleMethod
        };
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
        this.materialExpirViewOverrideGridContainer = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridData = [];
        this.currentSelectedViewOverrideRecord = null;
        this.filter = null;
        this.sortOptions = null;
        this.initViewOverrideAttachmentBar();

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('RECORD_CHANGED', function ( ) {
            self.changeSelectedRow();
        } );
        $scope.$on( 'PRINT_LABEL', function ( ) {
            self.printTransactionReport();
        } );

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, self.enums.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION);
        });

        $scope.$on( 'VIEW_OVERRIDE', function ( ) {
            self.getMaterialExpirViewOverrideList();
        } );
        this.getCurrentDate();
    }

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            } else if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Inventory Item Number') {
                if (keyValuePair['INV']) {
                    this.valsrc['criteria-1'] = keyValuePair['INV'];
                }
            }
        }
    }

    getCurrentDate() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.repaint();
    }

    formatRows(e) {
        let conditionalFormatMap = this.enums.CONDITIONAL_FORMAT.TCM_VIEW_TRANSACTION;
        let getterMap = {};
        getterMap[conditionalFormatMap.partNumber.columnValue] = (data) => data.partNumber;
        getterMap[conditionalFormatMap.shelfLifeExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeExpirationDate);
        getterMap[conditionalFormatMap.roomTemperatureExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.roomTemperatureExpirationDate);
        getterMap[conditionalFormatMap.shelfLifeWipExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeWipExpirationDate);
        getterMap[conditionalFormatMap.coolerExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.coolerExpirationDate);
        getterMap[conditionalFormatMap.remainingRoomMinutes.columnValue] = (data) => data.remainingRoomMinutes;
        getterMap[conditionalFormatMap.inventoryStatus.columnValue] = (data) => data.inventoryStatus;
        getterMap[conditionalFormatMap.transactionType.columnValue] = (data) => data.statusType;

        formatGridRows(e, this.formattingConditions, getterMap, conditionalFormatMap);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            if (self.domain.viewTransactionsListGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;

                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedRow == null) {
                        self.domain.currentSelectedRecord = self.domain.viewTransactionsListGridDataResult[0];
                    }
                    self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.viewTransactionMapSource.filter(self.filter ? self.filter : null);
                    self.viewTransactionMapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.viewTransactionsListGridDataResult = self.viewTransactionMapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.viewTransactionMapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.viewTransactionsListGridDataResult = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.data);
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
            //Conditional Formatting
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": true,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function () {
                        openConditionFormat();
                    },
                    "onInitialized": function (e) {
                        self.getTcmImSetup(e);
                    }
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };

        gridConfig.onRowPrepared = (e) => {
            self.formatRows(e);
        };

        return gridConfig;
    }

    queryData(params, qsource) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = null;
        $log.info('queryData: ', params);
        this.domain.lastQuery = angular.copy(params);
        this.viewTransactionsListService.getViewTransactionQueryList(params).then(data => {
            $log.info('getViewTransactionQueryList: ', data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessViewTransactionsList').modal('show');
            } else {
                this.domain.viewTransactionsListGridData = data.transactionList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.createMapSource();
            }
        } );
    }

    createMapSource() {
        this.viewTransactionMapSource = new DevExpress.data.DataSource({
            "store":    this.domain.viewTransactionsListGridData.slice(),
            "paginate": false
        });
        this.domain.viewTransactionsListGridDataResult = this.viewTransactionMapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
        this.firstLoad = true;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.STORAGE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poReleaseNum',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'vname',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'receivedBy',
                "caption":   lang.RECEIVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'mslLevel',
                "caption":   lang.MOISTURE_SENSITIVITY_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'cureType',
                "caption":   lang.CURE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'msdsNumber',
                "caption":   lang.MSDS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'roomLifeMinutes',
                "caption":   lang.ROOM_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationPerformed',
                "dataType":  'number',
                "caption":   lang.REQUALIFICATIONS_PERFORMED
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationsAllowed',
                "dataType":  'boolean',
                "caption":   lang.REQUALIFICATIONS_ALLOWED
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceiverCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVER_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'inspectedBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'receiverDisposition',
                "caption":   lang.RECEIVER_DISPOSITION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNumber',
                "caption":   lang.CERTIFICATE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'statusType',
                "caption":   lang.TRANSACTION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'roomTemperatureExpirationDate',
                "dataType":  'datetime',
                "caption":   lang.ROOM_TEMP_EXPIRATION
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.TRANSACTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_TRANSACTION
            },
            {
                "alignment": 'center',
                "dataField": 'transactionSn',
                "dataType":  'number',
                "caption":   lang.TRANSACTION_SN
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomLocation',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'parentInventoryItemNumber',
                "caption":   lang.PARENT_INVENTORY_ITEM_NUMBER
            },

        ];
        return columns;
    }

    printTransactionReport() {
        if (this.domain.currentSelectedRecord.statusType == "OUT") {
            this.printSheet();
        } else {
            this.printLabel();
        }
    }

    printSheet() {
        let params = {
            "transactionSn": this.domain.currentSelectedRecord.transactionSn.toString(),
            "businessUnit":  this.userData.businessUnit
        };
        return downloadFileFromServer('PUT', 'label/printBondingMaterialLabel', params);
    }

    printLabel() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "transactionId": this.domain.currentSelectedRecord.tcmTransactionPk.toString(),
            "rStatus":       null,
        };
        return downloadFileFromServer('PUT', 'label/printMaterialLabel', params);
    }

    initViewOverrideAttachmentBar() {
        this.viewOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };
        this.setupAttachBars(this.viewOverrideAttachSettings);
    }

    getMaterialExpirViewOverrideGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getMaterialExpirViewOverrideGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.viewOverrideAttachSettings.attachmentGrp = e.selectedRowsData[0].overrideAttachmentGrp;
            this.currentSelectedViewOverrideRecord = e.selectedRowsData[0];
        };

        return gridConfig;
    }

    getMaterialExpirViewOverrideGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang.WHO_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang.DATE
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang.COMMENTS
            },
        ];
        return columns;
    }

    getMaterialExpirViewOverrideList() {
        this.materialExpirViewOverrideGridData = [];
        this.viewOverrideAttachSettings.attachmentGrp = 0;
        let params = {
            "modLinkFrom":      "TCM_INVENTORY",
            "matAllocSnsnList": [ this.domain.currentSelectedRecord.tcmTransactionPk ],
            "businessUnit":     this.userData.businessUnit
        };
        this.viewTransactionsListService.getMaterialExpirViewOverrideList(params).then(res => {
            if (res.message) {
                this.warningMessage = this.getVariMessage(res.message);
                angular.element('#warningMessViewTransactionsList').modal('show');
            } else {
                this.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirViewOverrideGridData.length > 0) {
                    this.viewOverrideAttachSettings.attachmentGrp = this.materialExpirViewOverrideGridData[0].overrideAttachmentGrp;
                    this.currentSelectedViewOverrideRecord = this.materialExpirViewOverrideGridData[0];
                }
                angular.element('#materialExpirViewOverrideModal').modal('show');
            }
        });
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.loggedInUsersGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.viewTransactionsListGridDataResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.viewTransactionsListGridDataResult.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.viewTransactionsListGridDataResult[0];
                this.changeSelectedRow();
            } else {
                this.clearGridSelection();
            }
        } else {
            this.changeSelectedRow();
        }
    }
}

export default ViewTransactionsListController;
