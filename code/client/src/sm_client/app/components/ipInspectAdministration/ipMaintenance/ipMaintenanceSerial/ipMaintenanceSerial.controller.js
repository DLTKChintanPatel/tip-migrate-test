// LINT_TAG 3C3A0E614514DB4967C5F95B978FBA2F706A75B96AF230A2F43D9DCAA1F97C0E
'use strict';
import $log from 'hlog';
import IpMaintenanceController from '../ipMaintenance.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class IpMaintenanceSerialController extends IpMaintenanceController {
    constructor ( ipMaintenanceSerialService, dataService, $state, ipmaintenancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipMaintenanceSerial', dataService, ipmaintenancedomain, ipMaintenanceSerialService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;

        this.domain = ipmaintenancedomain;
        this.$scope = $scope;

        this.gridContainer = this.enums.IP_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = this.enums.IP_SERIAL_GRID_GENERIC_NAME;

        this.parentScope = $scope.$parent.$parent.vm;
        this.ipSerialService = ipMaintenanceSerialService;

        this.results = null;
        var self = this;
        if ( this.vari ) {
            this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipMaintenanceSerialGridConfig = self.getSerialGridConfig( self.vari[0] );
            } );
        }

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.getInspectionData();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.getInspectionData();
        } );

        this.activate();
    }

    activate () {
        super.activate();
    }

    getSerialGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getIpMaintenanceSerialColumns( lang );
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gridContainer );

            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                }
            } else {
                //e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                //self.domain.ipSelectRow = e.key;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipSerialGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.ipSerialGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    valChanged () {
        this.domain.setFlagChange( true );
    }

    addRemoveSerialNum() {
        //select from workorder serials also need to check ip type for use of model
        this.assignedSerialNumbers = this.domain.inspectDetails.assignedSerialNumbers;
        if (this.domain.gSerialAssign.length > 0 ) {
            if ( this.domain.inspectDetails.ipTypeObj.useSerialFromSn == "T" || this.domain.inspectDetails.ipTypeObj.forceWoSn == "T" ) {
                this.serialNumbers = this.domain.inspectDetails.serialNumbers;
                angular.element( '#serialAllocationModal' ).modal( 'show' );
            } else {
                this.openManualAssign('assign');
            }
        } else {
            this.openManualAssign('assign');
        }
    }

    snAllocationRight() {
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snAllocationRightAll() {
        var selectedOpts = $('#unassignedSerial option');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snAllocationLeft() {
        var selectedOpts = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    snAllocationLeftAll() {
        var selectedOpts = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    allocateSerialNumbers() {
        this.valChanged();
        this.domain.inspectDetails.serialList = [];
        this.allocateSerialNumbersAllocation();
    }

    allocateSerialNumbersAllocation() {
        var selectedOpts = $('#assignedSerial option');
        let serialNumberList = [];
        if (selectedOpts && selectedOpts.length > 0) {
            for (let i = 0; i < selectedOpts.length; i++) {
                serialNumberList.push(selectedOpts[i].value);
            }
        }
        if (serialNumberList.length > 0) {
            for (let i = 0; i < serialNumberList.length; i++) {
                let srl = {
                    "serialNum": serialNumberList[i],
                    "mrpStatus": "O"
                };
                this.domain.inspectDetails.serialList.push(srl);
            }
        }
        this.domain.inspectDetails.ipRec.lotQty = serialNumberList.length;
    }

    manageAssignedUnassignedSerials(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
        }
    }

    getRangeGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getSerialColumn( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSNRecord = e.data;
            }
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    openManualAssign ( val ) {
        this.rangeGridContainer = this.enums.SN_RANGE_GRID_CONTAINER;
        this.rangeGenericName = this.enums.SN_RANGE_GENERIC_NAME;
        this.rangeGridConfig = this.getRangeGrid( this.vari[0] );
        this.serialNumberParams = {};
        this.rangeGridData = this.objectIsEmpty(this.domain.inspectDetails.serialList) ? [] : angular.copy(this.domain.inspectDetails.serialList);
        this.clearSerialFields();
        angular.element( '#assignRangeModal' ).modal( 'show' );
    }

    clearSerialFields() {
        this.timeout(()=>{
            this.serialNumberParams = {
                "lotQty":         this.domain.inspectDetails.ipRec.lotQty,
                "partNumber":     this.domain.inspectDetails.ipRec.partNumber,
                "numberOfSn":     this.domain.inspectDetails.serialList.length,
                "serialPattern":  '',
                "startSerialNum": '',
                "endSerialNum":   ''
            };
        }, 0);
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.rangeGridData.map(item => item.serialNum),
                    "serialPattern":         this.serialNumberParams.serialPattern,
                    "quantity":              this.domain.inspectDetails.ipRec.lotQty,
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
                            this.rangeGridData.push({
                                "beginningSn": this.serialNumberParams.endingSerial,
                                "serialNum":   serial,
                            });
                        }
                        this.serialNumberParams.numberOfSn = this.rangeGridData.length;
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
        let params = {
            "serialPattern":  this.serialNumberParams.serialPattern,
            "startingSerial": this.serialNumberParams.startSerialNum,
            "endingSerial":   this.serialNumberParams.endSerialNum,
            "quantity":       this.domain.inspectDetails.ipRec.lotQty - this.rangeGridData.length,
            "moduleType":     "IP",
            "checkDupPnSn":   "F",
            "businessUnit":   this.domain.inspectDetails.ipRec.businessUnit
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
                        //dont care about duplicate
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
                if (serialsList.length + this.serialNumberParams.numberOfSn <= this.domain.inspectDetails.ipRec.lotQty) {
                    this.rangeGridData = this.rangeGridData.concat(serialsList.map(row => {
                        return {
                            "beginningSn": this.serialNumberParams.endingSerial,
                            "serialNum":   row,
                        };
                    }));
                    this.serialNumberParams.numberOfSn = this.rangeGridData.length;
                    this.invalidInput = false;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    manualAssignOkClick() {
        if ( this.rangeGridData.length() <= this.domain.inspectDetails.ipRec.lotQty ) {
            this.valChanged();
            this.domain.inspectDetails.serialList = [];
            if (this.rangeGridData.length > 0) {
                for (let i = 0; i < this.rangeGridData.length; i++) {
                    let srl = {
                        "serialNum": this.rangeGridData[i].serialNum,
                        "mrpStatus": "O"
                    };
                    this.domain.inspectDetails.serialList.push(srl);
                }
            }
            angular.element( '#assignRangeModal' ).modal( 'hide' );
        }
    }

    removeSerialNum() {
        if (!this.objectIsEmpty(this.currentSelectedSNRecord)) {
            this.rangeGridData = this.rangeGridData.filter(row => row.serialNum != this.currentSelectedSNRecord.serialNum);
            this.serialNumberParams.numberOfSn = this.rangeGridData.length;
        }
    }
}

export default IpMaintenanceSerialController;
