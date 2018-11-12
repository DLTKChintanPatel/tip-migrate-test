// LINT_TAG 947BA8B030831C991691A0FCE2B4B627BC2EE3BF5919C4B60BC7D49D0C766571
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController from '../../../grid/grid.controller';
class RISerialNumberController extends ReceivingInspectionController {
    constructor(RISerialNumberService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RISerialNumber", RISerialNumberService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout)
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
        this.RISerialGridContainer = this.enums.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER;
        this.loadSerialGrid();
    }

    loadSerialGrid() {
        this.serialGridConfig = this.getSerialGridConfig();
        this.RISerialData = [];
        this.clearSerialFields();
    }

    clearSerialFields() {
        this.serialNumberParams = {
            lotQty: this.domain.currentSelectedRI.lotQty,
            partNumber: this.domain.currentSelectedRI.partNumber,
            numberOfSn: this.RISerialData.length,
            serialPattern: '',
            startSerialNum: '',
            endSerialNum: ''
        };
    }

    clickOK() {
        this.parentscope[this.saveevent](this.serialNumberParams);
        angular.element('#riserialnumber').modal('hide');
    }

    generateSerialNums() {
        // TODO:
        let params = {
            "serialPattern": this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial": this.serialNumberParams.endSerialNum,
            "quantity": this.domain.currentSelectedRI.lotQty,
            "moduleType": "RI",
            "checkDupPnSn": this.domain.riSetup.checkDupPnSn,
            "businessUnit": this.domain.currentSelectedRI.businessUnit
        };

        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.data.message) {
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1:
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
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
                        this.invalidSerialRangeMessage = data.data.message;
                }
            } else {
                let serialsList = data.data.serialNumbers;
                this.RISerialData = this.RISerialData.concat(serialsList.map(row => { return {serialNumber: row}; }));
                this.serialNumberParams.numberOfSn = this.RISerialData.length;
                this.invalidInput = false;
            }
        });
    }

    removeSerialNum() {
        if (!this.objectIsEmpty(this.currentSelectedSNRecord)) {
            this.RISerialData = this.RISerialData.filter(row => row.serialNumber != this.currentSelectedSNRecord.serialNumber);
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
            this.currentSelectedSNRecord = e.data;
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

}

export function openRISerialNumberModal() {
    angular.element('#riserialnumber').modal('show');
}

export default RISerialNumberController;
