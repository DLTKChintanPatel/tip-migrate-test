// LINT_TAG 245CCF3ACD22C3A46E82AF03969C6769C9A8F0278504DFC2BDC269218B9B85ED
'use strict';
import $log from 'hlog';
import ViewTransactionsController from '../viewTransactions.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import JsBarcode from 'jsbarcode';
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
            "queryType":    'TCM_VIEW_TRANS',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     false,
            "ctx":          this,
            "addCol":       this.domain.addCol,
        };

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
        this.getCurrentDate();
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
                            if (updatedDate.add(val, 'days').isSame(data.shelfLifeExpirationDate, 'day')) {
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
            self.domain.currentSelectedRecord = e.data;
            self.domain.currentRecordIndex = self.domain.viewTransactionsListGridDataResult.indexOf(e.data);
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

    queryData(params) {
        if (!params) {
            params = {};
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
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
        this.dataService.getTcmBondingMaterialInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message === null) {
                    that.labelData = data.data;
                    let dispositionMapping = {
                        "A": 'ACCEPT',
                        "O": 'SHORT_FORM_OPEN',
                        "R": 'REJECT',
                        "S": 'SCRAP',
                        "D": 'DESTROYED_IN_TEST'
                    };
                    let tempKey = dispositionMapping[that.labelData.receiverDisposition];
                    that.labelData.receiverDisposition = this.vari[0][tempKey] ? this.vari[0][tempKey] : tempKey;
                    let labelElement = angular.element('#bonding-material-label')[0];
                    let opt = {
                        "margin":      0,
                        "filename":    that.labelData.workOrder + '.pdf',
                        "image":       { "type": 'jpeg', "quality": 1.0 },
                        "html2canvas": { "scale": 2 },
                        "jsPDF":       { "unit": 'in', "format": [ 8.0, 11.0 ], "orientation": 'portrait' }
                    };

                    // Build PDF and output to new window
                    that.timeout(() => {
                        JsBarcode("#bonding-material-barcode", this.labelData.inventoryItemNumber, {
                            "format": "CODE39"
                        });
                        html2pdf().set(opt).from(labelElement).toPdf()
                            .get('pdf').then(function (pdf) {
                                pdf.autoPrint();
                                window.open(pdf.output('bloburl'), '_blank');

                                that.labelData = {};
                            });
                    });
                }
            });
    }

    printLabel() {
        this.materialLabelPdf = this.domain.materialLabelPdf;

        let that = this;

        JsBarcode("#barcode", this.materialLabelPdf.inventoryItemNumber, {
            "format": "CODE39"
        });

        var labelElement = document.querySelector('#material-label');
        let opt = {
            "margin":      0,
            "filename":    this.materialLabelPdf.inventoryItemNumber + '.pdf',
            "image":       { "type": 'jpeg', "quality": 1.0 },
            "html2canvas": { "scale": 2 },
            "jsPDF":       { "unit": 'in', "format": [ 8.0, 11.0 ], "orientation": 'portrait' }
        };

        html2pdf().set(opt).from(labelElement).toPdf()
            .get('pdf').then(function (pdf) {
                pdf.autoPrint();
                window.open(pdf.output('bloburl'), '_blank');
            });
    }
}

export default ViewTransactionsListController;
