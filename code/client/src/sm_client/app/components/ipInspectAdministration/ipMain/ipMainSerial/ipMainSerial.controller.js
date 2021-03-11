// LINT_TAG 30D6D5C37B9A9FD13CBE7F9D7A9E22B592E0DB2A17376289BA14E12B349F05DF
'use strict';

import $log from 'hlog';
import IpMainController from '../ipMain.controller';
import GridController from '../../../grid/grid.controller';
import { openTwoPaneForm } from '../../../common/twoPaneForm/twoPaneForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridSaveEditData } from '../../../grid/grid.controller';

class IpMainSerialController extends IpMainController {
    constructor(ipMainSerialService, dataService, $state, ipMainDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipMainSerial', dataService, ipMainDomain, ipMainSerialService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.$stateParams = $stateParams;
        this.domain = ipMainDomain;
        this.$scope = $scope;
        this.gridContainer = this.enums.IP_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = this.enums.IP_SERIAL_GRID_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        this.ipSerialService = ipMainSerialService;
        this.results = null;
        this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig(this.vari[0]);
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.activate();
        var self = this;
        $scope.$on('IP_RECORD_CANCEL', function() {
            self.cancelChanges();
        });
        $scope.$on('IP_RECORD_SAVE', function() {
            self.saveSerials();
        });
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "ipMainSerial tip:logout", event );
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
    }

    activate() {
        super.activate();
    }

    isReadOnly() {
        return this.domain.inspectDetails.ipRec.ipsn == null || this.domain.inactiveList;
    }

    cancelChanges() {
        this.domain.inspectDetails = angular.copy(this.domain.origDetails);
        this.domain.recordEdited = false;
    }

    getSerialGridConfig(lang) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getIpMaintenanceSerialColumns(lang);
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
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (e.component.getSelectedRowsData(0)[0]) {
                    e.component.selectRowsByIndexes(0);
                }
            } else {
                //e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.key) {
                //self.domain.ipSelectRow = e.key;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.ipSerialGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainer, this.ipSerialGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    valChanged() {
        this.domain.recordEdited = true;
    }

    cancelSerialChanges() {
        this.domain.inspectDetails = angular.copy(this.domain.origDetails);
    }

    addRemoveSerialNum() {
        if (this.domain.serialNumbers && this.domain.serialNumbers.length > 0) {
            this.domain.inspectDetails.assignedSerialNumbers.sort();
            this.domain.serialNumbers.sort();
            let minLeft = 0;
            let minRight = 1;
            let lrparams = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.domain.inspectDetails.ipRec.partNumber,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.domain.inspectDetails.ipRec.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.domain.serialNumbers,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.domain.inspectDetails.assignedSerialNumbers,
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": this.scrapStatusBySerial
            };
            openTwoPaneForm(this, lrparams);
            angular.element("#twoPaneForm").modal("show");
        } else {
            this.createSerialModalOpen();
        }
    }

    createSerialModalOpen() {
        angular.element('#traceBySerial').modal('show');
        this.partNumber = this.domain.inspectDetails.ipRec.partNumber;
        this.numberOfSn = this.domain.inspectDetails.serialList.length;
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        this.traceBySerialGridData = this.domain.inspectDetails.serialList ? this.domain.inspectDetails.serialList : [];
    }

    twoPaneDone() {
        this.domain.recordEdited = true;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
            "serialList":   this.assigned,
        };
        this.dataService.getSerialDispositionFail(params).then(data => {
            if (data.data.serialList && data.data.serialList.length > 0) {
                let warningMessage = this.vari[0].NO_USE_SERIALS;
                warningMessage = warningMessage.replace("%1%", data.data.serialList);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.cancelSerialChanges();
            } else {
                this.domain.inspectDetails.serialList = this.domain.inspectDetails.assignedSerialNumbers.map(serial => {
                    return {
                        "serialNum": serial,
                        "quantity":  1
                    };
                });
                this.domain.inspectDetails.ipRec.lotQty = this.domain.inspectDetails.assigned.length;
                this.saveSerials();
            }
        });
    }

    getTraceBySerialGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getSerialColumn(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.traceBySerialGridData.length > 0) {
                this.selectedRowIndex = 0;
                this.traceBySerialGridSelectedData = this.traceBySerialGridData[0].serialNum;
            }
        };
        gridConfig.onEditingStart = (e) => {
            let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridSelectRows(this.traceBySerialGridContainer, e.key, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                gridSaveEditData(this.traceBySerialGridContainer);
                this.selectedRowIndex = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNum;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    generateSerialNums() {
        // this.traceBySerialGridData = [];
        let serialsList = angular.copy(this.traceBySerialGridData);
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       0//this.domain.inspectDetails.ipRec.lotQty
        };
        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';
            if (data.data.message) {
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1: {
                        let msg = this.getVariMessage("SN_END_MATCH_EXPECTED");
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = tthis.getVariMessage(data.data.message) + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                }
            } else {
                let serialNum = '';
                for (let i = 0; i < data.data.serialNumbers.length; i++) {
                    serialNum = data.data.serialNumbers[i];
                    let serialNumObj = {
                        "serialNum": serialNum
                    };
                    serialsList.push(serialNumObj);
                }
                this.traceBySerialGridData = angular.copy(serialsList);
                this.numberOfSn = this.traceBySerialGridData.length;
            }
        });
    }

    removeSerialNum() {
        if (this.traceBySerialGridSelectedData) {
            for (var i = 0; i < this.traceBySerialGridData.length; i++) {
                if (this.traceBySerialGridData[i].serialNum === this.traceBySerialGridSelectedData) {
                    this.traceBySerialGridData.splice(i, 1);
                }
            }
            getGridInstance(this.traceBySerialGridContainer).refresh();
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_THE_SERIAL_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.traceBySerialGridData.map(item => item.serialNum),
                    "serialPattern":         this.serialPattern,
                    "quantity":              -1, // this.domain.inspectDetails.ipRec.lotQty,
                    "moduleType":            'IP',
                    "businessUnit":          this.userData.businessUnit
                };
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                        if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                        } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                        }
                    } else {
                        for (let serial of data.data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNum": serial
                            });
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length < this.domain.inspectDetails.ipRec.lotQty) {
            this.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMS_LESS_THAN_LOT"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.setSerialNumbersForCreateIP();
                } else {
                    this.cancelChanges();
                }
            });
        } else if (this.traceBySerialGridData.length > this.domain.inspectDetails.ipRec.lotQty) {
            this.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    angular.element('#traceBySerial').modal('show');
                } else {
                    this.cancelChanges();
                }
            });
        } else {
            this.setSerialNumbersForCreateIP();
        }
    }

    traceBySerialOk() {
        angular.element('#traceBySerial').modal('hide');
        this.validateTraceBySerial();
    }

    setSerialNumbersForCreateIP() {
        if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
            this.domain.inspectDetails.serialList = this.traceBySerialGridData.map(serial => {
                return {
                    "serialNum": serial.serialNum,
                    "quantity":  1
                };
            });
            this.saveSerials();
        }
    }

    saveSerials() {
        this.domain.inspectDetails.ipRec.orderDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        this.domain.inspectDetails.ipRec.dueDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        this.domain.inspectDetails.ipRec.dateInsp = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dateInsp);
        this.domain.inspectDetails.ipRec.dateCompleted = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dateCompleted);

        let params = {
            "ipRec":           this.domain.inspectDetails.ipRec,
            "processCodeList": this.domain.inspectDetails.processCodeRel.map(obj => obj.processCode),
            "serialList":      this.domain.inspectDetails.serialList
        };
        this.ipSerialService.saveIpIdent(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectDetails = data;
                angular.copy(this.domain.inspectDetails, this.domain.origDetails);
                this.domain.recordEdited = false;
                this.domain.inspectDetails.assignedSerialNumbers = this.domain.inspectDetails.serialList.map(serial => {
                    if (serial.mrpStatus == "0") {
                        return serial;
                    }
                });
                this.domain.recordEdited = false;
            }
        });
    }
}

export default IpMainSerialController;
