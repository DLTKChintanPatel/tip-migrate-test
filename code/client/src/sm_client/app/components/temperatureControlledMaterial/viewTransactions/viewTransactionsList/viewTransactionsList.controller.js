// LINT_TAG 5BB2D43CADB9E7C8F5C73D19B8E30EE2F4E3837EA73BE1DB72A5454B82DC9B97
'use strict';
import $log from 'hlog';
import ViewTransactionsController from '../viewTransactions.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import JsBarcode from 'jsbarcode';
//import 'html2pdf';
import { setupConditionFormat, openConditionFormat } from "../../../common/conditionFormat/conditionFormat.controller";
import moment from 'moment';
class ViewTransactionsListController extends ViewTransactionsController {
    constructor ( viewTransactionsListService, dataService, $state, viewtransactionsdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'viewTransactionsList', dataService, viewtransactionsdomain, viewTransactionsListService, $state, $stateParams, $q, $scope, $timeout, $location );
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
        this.initViewOverrideAttachmentBar();

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'PRINT_LABEL', function ( ) {
            self.printTransactionReport();
        } );

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, "SN");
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
                this.currentDate = moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.repaint();
    }

    formatRows(e) {
        $log.info("formatRows", e);
        if (e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if (cf.enabled == 'T') {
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

    processFormatCriteria(crit, data) {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        switch (crit.columnValue) {
            case "shelfLifeExpirationDate":
                if (data.shelfLifeExpirationDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            let updatedDate = moment(this.currentDate);
                            let shelfLifeExpirationDate = this.frmtDateToDate(data.shelfLifeExpirationDate);
                            if (updatedDate.add(val, 'days').isSame(shelfLifeExpirationDate, 'day')) {
                                return true;
                            }
                        }
                    }
                }
                return false;
            case "roomTemperatureExpirationDate":
                if (data.roomTemperatureExpirationDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            let updatedDate = moment(this.currentDate);
                            if (updatedDate.add(val, 'days').isSame(data.roomTemperatureExpirationDate, 'day')) {
                                return true;
                            }
                        }
                    }
                }
                return false;
            case "partNumber":
                if (data.partNumber) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        switch (crit.operationValue) {
                            case "START":
                                if (data.partNumber.startsWith(val)) {
                                    return true;
                                }
                                break;
                            case "END":
                                if (data.partNumber.endsWith(val)) {
                                    return true;
                                }
                                break;
                            case "CONTAIN":
                                if (data.partNumber.indexOf(val) > -1) {
                                    return true;
                                }
                                break;
                            case "NOTCONTAIN":
                                if (data.partNumber.indexOf(val) == -1) {
                                    return true;
                                }
                                break;
                            default:
                                break;
                        }
                    }
                }
                return false;
            default:
                return false;
        }
    }
    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.viewTransactionsListGridData.length > 0) {
                if (keys.length == 0 && angular.equals(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                }
                self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                self.domain.viewTransactionsListGridDataResult = e.component.getDataSource().store()._array;
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(self.domain.currentSelectedRecord);
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.data);
            }
        };

        gridConfig.scrolling = {
            "mode": "standard"
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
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
                        self.getPwAdmin(e);
                    },
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };

        gridConfig.onRowPrepared = (e) => {
            self.formatRows(e);
        };

        return gridConfig;
    }

    getPwAdmin(e) {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'TCM'
        };

        this.dataService.getModuleSetupData(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.pwAdmin = data.data.tcmPwadmin;
                    self.timeout(() => {
                        e.component.option({
                            "disabled": !self.domain.pwAdmin.conditionalFormattingAllowance
                        });
                    }, 0);
                }
            });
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
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessViewTransactionsList').modal('show');
            } else {
                this.domain.viewTransactionsListGridData = data.transactionList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
            }
        } );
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
                "dataType":  'date',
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
                "dataType":  'date',
                "caption":   lang.DATE_OF_TRANSACTION
            }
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
            "transactionSn": this.domain.currentSelectedRecord.transactionSn,
            "businessUnit":  this.userData.businessUnit
        };
        let that = this;
        this.dataService.printTcmBondingMaterialInfo(params)
            .then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'application/pdf' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            });
    }

    printLabel() {
        var params = {
            "businessUnit":  this.userData.businessUnit,
            "transactionId": this.domain.currentSelectedRecord.tcmTransactionPk,
            "rStatus":       null,
        };
        this.dataService.printMaterialLabel(params).then(result => {
            var contentDispositionHeader = result.headers('Content-Disposition');
            var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            var file = new Blob([ result.data ], { "type": 'application/pdf' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
        });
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
            "viewingDoc":          false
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
}

export default ViewTransactionsListController;
