// LINT_TAG EFE9B2335750549DE1F607D9B02A8F6F35395F2E9B97DD5CB6524F157CDE17D1
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance } from '../../../grid/grid.controller';
let childScope;
class RISerialNumberController extends ReceivingInspectionController {
    constructor(RISerialNumberService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RISerialNumber", RISerialNumberService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RISerialNumberService = RISerialNumberService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        this.serialNumberParams = {};
        this.currentSelectedSNRecord = {};
        this.itemMaster = {};
        this.RISerialGridContainer = this.enums.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
        childScope = this;
        this.clearScopeAttributes();
        this.loadSerialGrid();
        this.loadItemMaster();
    }

    clearScopeAttributes() {
        this.parentscope = null;
        this.saveevent = null;
        this.confirmModalYesEvent = null;
        this.confirmModalNoEvent = null;
        this.warningModalOkEvent = null;
    }

    loadSerialGrid(parentscope, saveevent, confirmModalYesEvent, confirmModalNoEvent, warningModalOkEvent) {
        this.parentscope = parentscope;
        this.saveevent = saveevent;
        this.confirmModalYesEvent = confirmModalYesEvent;
        this.confirmModalNoEvent = confirmModalNoEvent;
        this.warningModalOkEvent = warningModalOkEvent;
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = this.getRiSerialData();
        this.clearSerialFields();
        let dataGrid = getGridInstance(this.RISerialGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    loadItemMaster () {
        let params = {
            "partNumber":   this.domain.riIdentRec.riRecord ? this.domain.riIdentRec.riRecord.partNumber : this.domain.currentSelectedRI.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        var self = this;
        this.serialNumberParams.serialPattern = "";
        return this.dataService.getItemMaster( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = this.getVariMessage( data.message );
                angular.element( '#warningMessRiSerial' ).modal( 'show' );
            } else {
                if ( data.data.itemMaster ) {
                    this.itemMaster = data.data.itemMaster;
                    this.serialNumberParams.serialPattern = this.itemMaster.patternNumber ? this.itemMaster.patternNumber : null;
                }
            }
        } );
    }

    clearSerialFields() {
        this.timeout(()=>{
            this.serialNumberParams = {
                "lotQty":         this.getLotQuantity(),
                "partNumber":     this.domain.currentSelectedRI.partNumber,
                "numberOfSn":     this.RISerialData.length,
                "serialPattern":  this.itemMaster.patternNumber ? this.itemMaster.patternNumber : '',
                "startSerialNum": '',
                "endSerialNum":   ''
            };
        }, 0);
    }

    clickOK() {
        if (this.validateSerialList()) {
            if (this.isFromRiTraceableElementSelectModal()) {
                this.parentscope.serialNumberModalClickOk(angular.copy(this.RISerialData));
                angular.element('#riserialnumber').modal('hide');
            } else if (this.domain.initiationRecordsSavedLocally) {
                this.saveTransactListLocally();
                this.updateRiRecordLocally(this.RISerialData, true);
            } else {
                this.parentscope[this.saveevent](angular.copy(this.RISerialData));
            }
        }
    }

    clickCancel() {
        if (this.parentscope.cancelSerialModal && !this.isFromRiTraceableElementSelectModal()) {
            this.parentscope.cancelSerialModal();
        }
    }

    saveTransactListLocally() {
        this.domain.modifiedRiIdentRec.transactList = angular.copy(this.RISerialData);
        this.domain.modifiedRiIdentRec.transactList.forEach(item => item.qtySn = 1);
        angular.element('#riserialnumber').modal('hide');
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.RISerialData.map(item => item.beginningSn),
                    "quantity":              this.getLotQuantity(),
                    "serialPattern":         this.serialNumberParams.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.currentSelectedRI.businessUnit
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
                                "businessUnit": this.domain.currentSelectedRI.businessUnit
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

        if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && !( this.itemMaster.allowSnSpecialChars == 'T' ) ) {
            // check against forbidden characters
            let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
            if ( regExp.test( this.serialNumberParams.serialPattern ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                angular.element( '#warningMessRiSerial' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.serialNumberParams.startSerialNum ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                angular.element( '#warningMessRiSerial' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.serialNumberParams.endSerialNum ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                angular.element( '#warningMessRiSerial' ).modal( 'show' );
                return;
            }
        }

        let params = {
            "serialPattern":  this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial":   this.serialNumberParams.endSerialNum,
            "quantity":       this.getLotQuantity() - this.RISerialData.length,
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
                if (serialsList.length + this.serialNumberParams.numberOfSn <= this.getLotQuantity()) {
                    this.RISerialData = this.RISerialData.concat(serialsList.map(row => {
                        return {
                            "beginningSn":  row,
                            "endingSn":     this.serialNumberParams.endingSerial,
                            "businessUnit": this.domain.currentSelectedRI.businessUnit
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
        gridConfig.columns = this.RISerialNumberService.getSerialGridColumns(this.vari[0]);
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
        this.warningMessage = '';
        if (this.RISerialData.length > this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY");
        } else if (this.isFromRiTraceableElementSelectModal() && this.RISerialData.length < this.serialNumberParams.lotQty) {
            this.warningMessage = this.getVariMessage("MORE_SERIAL_NUMBERS_ARE_REQUIRED_FOR_THIS_RECORD_SERIAL_ENTERED_BUT_REQUIRED_MORE");
            this.warningMessage = this.warningMessage.replace("%1%", this.RISerialData.length).replace("%2%", this.serialNumberParams.lotQty);
        }
        if (!this.isNullOrEmptyString(this.warningMessage)) {
            angular.element('#warningModalRiSerial').modal('show');
            return false;
        }
        return true;
    }

    getRiSerialData() {
        let riSerialData = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        if (this.isFromRiTraceableElementSelectModal()) {
            let selectedUniqueTraceElement = this.parentscope.currentSelectedTraceableElement;
            riSerialData = this.getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement);
        }
        return riSerialData;
    }

    getSerialsForCurSelectedUniqueTrace(selectedUniqueTraceElement) {
        let transList = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        let key = this.getUniqueKeyOfTraceableElement(selectedUniqueTraceElement);
        transList = transList.filter(item => key == this.getUniqueKeyOfTraceableElement(item) && item.beginningSn);
        return transList;
    }

    getLotQuantity() {
        return this.isFromRiTraceableElementSelectModal() ? this.parentscope.lotQty : this.domain.currentSelectedRI.lotQty;
    }

    isFromRiTraceableElementSelectModal() {
        return this.parentscope && this.parentscope.name == "riTraceableElementSelect";
    }
}

export function openRISerialNumberModal({ parentscope, saveevent, confirmModalYesEvent, confirmModalNoEvent, warningModalOkEvent } = {}) {
    childScope.RISerialData = [];
    childScope.loadSerialGrid(parentscope, saveevent, confirmModalYesEvent, confirmModalNoEvent, warningModalOkEvent);
    childScope.loadItemMaster();
    angular.element('#riserialnumber').modal('show');
}

export default RISerialNumberController;
