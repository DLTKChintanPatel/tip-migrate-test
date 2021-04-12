// LINT_TAG CADC997BCE4B7E29919191FD99C8CC17D682E4D623FE6B96261BC620DF9486AE
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
let childScope;
class RiMaintenanceSerialNumberController extends RiMaintenanceController {
    constructor(riMaintenanceSerialNumberService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService) {
        super("riMaintenanceSerialNumber", riMaintenanceSerialNumberService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceSerialNumberService = riMaintenanceSerialNumberService;
        this.riMaintenanceService = riMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        this.serialNumberParams = {};
        this.currentSelectedSNRecord = {};
        this.RISerialGridContainer = this.enums.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
        childScope = this;
        this.domain = riMaintenanceDomain;
        this.loadSerialGrid();
    }

    loadSerialGrid() {
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = this.objectIsEmpty(this.domain.modifiedRiIdentRec.transactList) ? [] : angular.copy(this.domain.modifiedRiIdentRec.transactList);
        this.clearSerialFields();
    }

    clearSerialFields() {
        this.timeout(()=>{
            this.serialNumberParams = {
                "lotQty":         this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty,
                "partNumber":     this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
                "numberOfSn":     this.RISerialData.length,
                "serialPattern":  '',
                "startSerialNum": '',
                "endSerialNum":   ''
            };
        }, 0);
    }

    clickOK() {
        if (this.validateSerialList()) {
            this.parentscope[this.saveevent](angular.copy(this.RISerialData));
        }
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        let lotQty = this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.RISerialData.map(item => item.beginningSn),
                    "quantity":              lotQty,
                    "serialPattern":         this.serialNumberParams.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                };
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        switch (data.data.messageCode) {
                            case 4:
                                this.invalidSerialRange = false;
                                if (this.domain.riSetup.checkDupPnSn == "M") {
                                    this.invalidInput = false;
                                    this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                                    angular.element('#confirmModalRiSerial').modal('show');
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                                    angular.element('#warningMessRiSerial').modal('show');
                                }
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                                if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                                }
                        }
                    } else {
                        for (let serial of data.data.serialNumbers) {
                            this.RISerialData.push({
                                "beginningSn":  serial,
                                "endingSn":     serial,
                                "businessUnit": this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                            });
                        }
                        this.serialNumberParams.numberOfSn = this.RISerialData.length;
                        this.invalidInput = false;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums() {
        // TODO:
        let lotQty = this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.lotQty : this.domain.currentSelectedRI.lotQty;
        let params = {
            "serialPattern":  this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial":   this.serialNumberParams.endSerialNum,
            "quantity":       lotQty - this.RISerialData.length,
            "moduleType":     "RI",
            "checkDupPnSn":   this.domain.riSetup.checkDupPnSn,
            "businessUnit":   this.domain.currentSelectedRI.businessUnit
        };

        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.data.message) {
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 4:
                        this.invalidSerialRange = false;
                        if (this.domain.riSetup.checkDupPnSn == "M") {
                            this.invalidInput = false;
                            this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                            angular.element('#confirmModalRiSerial').modal('show');
                        }
                        if (this.domain.riSetup.checkDupPnSn == "P") {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                            angular.element('#warningMessRiSerial').modal('show');
                        }
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.data.message] + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                }
            } else {
                let serialsList = data.data.serialNumbers;
                if (serialsList.length + this.serialNumberParams.numberOfSn <= lotQty) {
                    this.RISerialData = this.RISerialData.concat(serialsList.map(row => {
                        return {
                            "beginningSn":  row,
                            "endingSn":     this.serialNumberParams.endingSerial,
                            "businessUnit": this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.businessUnit : this.domain.currentSelectedRI.businessUnit
                        };
                    }));
                    this.serialNumberParams.numberOfSn = this.RISerialData.length;
                    this.invalidInput = false;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    removeSerialNum() {
        if (!this.objectIsEmpty(this.currentSelectedSNRecord)) {
            this.RISerialData = this.RISerialData.filter(row => row.beginningSn != this.currentSelectedSNRecord.beginningSn);
            this.serialNumberParams.numberOfSn = this.RISerialData.length;
        }
    }

    getSerialGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMaintenanceSerialNumberService.getSerialGridColumns(this.vari[0]);
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSNRecord = e.data;
            }
        };
        return gridConfig;
    }

    confirmModalClickYes() {
        if (this.confirmModalYesEvent) {
            this.parentscope[this.confirmModalYesEvent]();
        }
    }

    confirmModalClickNo() {
        if (this.confirmModalNoEvent) {
            this.parentscope[this.confirmModalNoEvent]();
        }
    }

    warningClickOk() {
        if (this.warningModalOkEvent) {
            this.parentscope[this.warningModalOkEvent]();
        }
    }

    validateSerialList() {
        if (this.RISerialData.length > this.serialNumberParams.lotQty) {
            this.warningMessage = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
            angular.element('#warningModalRiSerial').modal('show');
            return false;
        }
        return true;
    }
}

export function openRiMaintenanceSerialNumberModal() {
    angular.element('#rimaintenanceserialnumber').modal('show');
    childScope.loadSerialGrid();
}

export default RiMaintenanceSerialNumberController;
