// LINT_TAG 479A0F6106A3A90015D423EF20FFDAE721AC2E4CB33A9058BC796F8D7B7C07DA
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, } from '../../../grid/grid.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';

var ritc;

class RITraceabilityController extends ReceivingInspectionController {
    constructor(RITraceabilityService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile) {
        super("RITraceability", RITraceabilityService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, false);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RITraceabilityService = RITraceabilityService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RTraceabilityGridContainer = this.enums.RI_ADD_REMOVE_TRACEABILITY_GRID_CONTAINER;
        this.RIAddRemoveTraceabilityGridGenericNameNonSerialized = this.enums.RI_ADD_REMOVE_TRACEABILITY_NONSERIALIZED_GENERIC_NAME;
        this.RIAddRemoveTraceabilityGridGenericNameSerialized = this.enums.RI_ADD_REMOVE_TRACEABILITY_SERIALIZED_GENERIC_NAME;
        this.$compile = $compile;
        this.riTraceGridCanEdit = true; // TODO:
        ritc = this;
        this.RiTraceCount = 0;
        this.domain = receivingInspectionDomain;
        this.riDomain = receivingInspectionDomain;
        this.isViewOnly = false;
        this.disableInventoryItemNumberField = false;
        if (this.domain && this.domain.isScreenReadOnly) {
            this.isViewOnly = true;
        }
    }

    populateGridIfMultipleShipment() {  //Populate the grid with host number so quantity gets delivered to host correctly, If user want to split the qty within a host order number then it can be done in RI Result screen
        if (this.domain.modifiedRiIdentRec.deliveryDateDetail && this.domain.modifiedRiIdentRec.deliveryDateDetail.length > 0 && !this.riTraceGridData.length) {
            for (let shipment of this.domain.modifiedRiIdentRec.deliveryDateDetail) {
                if (shipment.hostOrderNumber) {

                    // CBP -  After discussion with Jim and Alex, added condition to populate host order number for Oracle interface to fix issue with outbound agentfor BAE
                    let hostOrderNumber = null;
                    let isTraceFromHostNotEmpty = !this.isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.traceFromHost);
                    let isOracleMrpType = this.domain.modifiedRiIdentRec.riRecord.hostMrpType === 'ORACLE';
                    let sendLotOrSerialToOracle = this.userData && this.userData.businessUnitObj &&
                        (this.userData.businessUnitObj.oraMaterialLotTransaction == 'T' || this.userData.businessUnitObj.oraRiSerialTrans == 'T');

                    if (isTraceFromHostNotEmpty || (isOracleMrpType && sendLotOrSerialToOracle)) {
                        hostOrderNumber = shipment.hostOrderNumber;
                    }
                    let newTrace = {
                        "tempKey":         this.RiTraceCount++,
                        "isNew":           true,
                        "qtySn":           shipment.lotQty,
                        "hostOrderNumber": hostOrderNumber,
                        "shelfLifeExpire": ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null)
                    };
                    this.riTraceGridData.push(newTrace);
                    if (newTrace.tempKey == 0) {
                        this.currentSelectedTrace = newTrace;
                        this.changeSelectedRow();
                    }
                }
            }
        }
    }

    refreshMainGrid() {
        let grid = getGridInstance(this.RTraceabilityGridContainer);
        if (grid) {
            grid.refresh();
        }
    }

    loadTraceableGrid(parentscope,
        saveevent,
        confirmModalYesEvent,
        confirmModalNoEvent,
        warningModalOkEvent) {
        this.timeout(() => {
            this.parentscope = parentscope;
            this.saveevent = saveevent;
            this.confirmModalYesEvent = confirmModalYesEvent;
            this.confirmModalNoEvent = confirmModalNoEvent;
            this.warningModalOkEvent = warningModalOkEvent;
            let self = this;
            this.riTraceGridData = [];
            this.refreshMainGrid();
            this.loadTraceFromHost();
            this.traceability();
            let promise;
            if (this.domain && this.domain.modifiedRiIdentRec) {
                if (this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.transactList) {
                    let params = {
                        'receiverNum':  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                        'businessUnit': this.domain.modifiedRiIdentRec.riRecord.businessUnit
                    };
                    promise = this.dataService.getRiTransactList(params).then(result => result.data).then(data => {
                        this.domain.modifiedRiIdentRec.transactList = data.riTransactList;
                        this.riTraceGridData = data.riTransactList;
                    });
                } else {
                    this.riTraceGridData = this.objectIsEmpty(this.domain.modifiedRiIdentRec.transactList) ? [] : angular.copy(this.domain.modifiedRiIdentRec.transactList);
                    promise = this.$q.resolve([]);
                }
            } else {
                this.riTraceGridData = [];
                promise = this.$q.resolve([]);
            }
            promise.then(() => {
                this.populateGridIfMultipleShipment();
                this.timeout(function () {
                    let dataGrid = getGridInstance(self.RTraceabilityGridContainer);

                    if (dataGrid) {
                        dataGrid.beginUpdate();

                        if (self.isSerialized()) {
                            dataGrid.columnOption("beginningSn", "visible", true);
                            // dataGrid.columnOption("manufacturer", "visible", false);
                            // dataGrid.columnOption("manufacturerDesc", "visible", false);
                            // dataGrid.columnOption("systemLot", "visible", false);
                            // dataGrid.columnOption("traceCode", "visible", false);
                        } else {
                            dataGrid.columnOption("beginningSn", "visible", false);
                            // dataGrid.columnOption("manufacturer", "visible", true);
                            // dataGrid.columnOption("manufacturerDesc", "visible", true);
                            // dataGrid.columnOption("systemLot", "visible", true);
                            // dataGrid.columnOption("traceCode", "visible", true);
                        }
                        dataGrid.columnOption("dateCode", "allowEditing", !self.hostDate);
                        dataGrid.columnOption("heatCode", "allowEditing", !self.hostHeat);
                        dataGrid.columnOption("inventoryItemNumber", "allowEditing", !self.hostInventoryItemNumber);
                        dataGrid.columnOption("lotCode", "allowEditing", !self.hostLot);
                        dataGrid.columnOption("traceCode", "allowEditing", !self.hostTrace);
                        dataGrid.columnOption("systemLot", "allowEditing", !self.hostSystem);
                        dataGrid.columnOption("shelfLifeExpire", "allowEditing", self.domain.riSetup.editExpirDate == 'T' ? true : false);

                        dataGrid.endUpdate();
                        dataGrid.refresh();
                    }

                    self.clearTraceableFields();
                }, 0);
            });
        }, 0);
    }

    loadTraceFromHost() {
        this.hostLot = false;
        this.hostDate = false;
        this.hostHeat = false;
        this.hostTrace = false;
        this.hostSerial = false;
        this.hostSystem = false;
        this.hostInventoryItemNumber = false;
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.traceFromHost) {
            let tfh = this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
            if ( tfh.find( item => {
                return item.trim() === 'LOT';
            })) {
                this.hostLot = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'DATE';
            })) {
                this.hostDate = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'HEAT';
            })) {
                this.hostHeat = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'TRACE';
            })) {
                this.hostTrace = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'SERIAL';
            })) {
                this.hostSerial = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'SYSTEM';
            })) {
                this.hostSystem = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'INVENTORY';
            })) {
                this.hostInventoryItemNumber = true;
            }
        }
    }

    clearTraceableFields() {
        this.dateCode =  '';
        this.lotCode =  '';
        this.heatCode =  '';
        this.traceCode = '';
        this.shelfLifeExpire = ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null);
        this.manufacturer = '';
    }

    clickOK() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        dataGrid.saveEditData().then(() => {
            if (this.validateQty()) {
                if (this.domain.initiationRecordsSavedLocally) {
                    this.saveTransactListLocally();
                    this.updateRiRecordLocally(this.riTraceGridData, false);
                } else {
                    this.parentscope[this.saveevent](angular.copy(this.riTraceGridData), true);
                }
            }
        });
    }

    clickCancel() {
        this.riTraceGridData = [];
        this.clearTraceableFields();
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        dataGrid.refresh();
        angular.element('#riTraceabilityModal').modal('hide');
        if (this.parentscope.cancelTraceableModal && !this.domain.initiationRecordsSavedLocally) {
            this.parentscope.cancelTraceableModal();
        }
    }

    saveTransactListLocally() {
        this.domain.modifiedRiIdentRec.transactList = angular.copy(this.riTraceGridData);
        angular.element('#riTraceabilityModal').modal('hide');
    }

    validateQty() {
        let qtySum = 0;
        if (this.riTraceGridData) {
            //floating numbers causing total be round wrong
            let decimalPercision = 0;
            for (let rowIndex = 0; rowIndex < this.riTraceGridData.length; rowIndex++) {
                if (!this.riTraceGridData[rowIndex].qtySn || this.riTraceGridData[rowIndex].qtySn == 0) {
                    this.messageDialogBoxService.show(this.vari[0].QTY_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    qtySum += this.riTraceGridData[rowIndex].qtySn;
                    //floating numbers causing total be round wrong -- checking decimal percision to round out floating point
                    if (!isFinite(this.riTraceGridData[rowIndex].qtySn)) return 0;
                    var e = 1, p = 0;
                    while (Math.round(this.riTraceGridData[rowIndex].qtySn * e) / e !== this.riTraceGridData[rowIndex].qtySn) {
                        e *= 10; p++;
                    }
                    if (p > decimalPercision) {
                        decimalPercision = p;
                    }
                }
            }
            qtySum = qtySum.toFixed(decimalPercision);
            if (qtySum > this.domain.modifiedRiIdentRec.riRecord.lotQty) {
                this.messageDialogBoxService.show(this.vari[0].SUM_OF_QTY_LESS_OR_EQUAL_LOT_WITH_QTYS.replace('%1%', qtySum).replace('%2%', this.domain.modifiedRiIdentRec.riRecord.lotQty), this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    defaultTraceable() {
        let inventoryItemNumberCount = this.riTraceGridData.filter((f) => f.inventoryItemNumber == this.inventoryItemNumber);
        if ( inventoryItemNumberCount.length > 0 ) {
            let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
            let row = dataGrid.getSelectedRowsData();
            if (row[0].inventoryItemNumber != this.inventoryItemNumber) {
                this.warningMessage = this.vari[0].RI_INVENTORY_ITEM_NUMBER_DUPLICATE;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        if (this.riTraceGridData) {
            let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
            let rows = dataGrid.getSelectedRowsData();
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if ( !this.hostDate) {
                    row.dateCode = this.dateCode ? this.dateCode.toUpperCase() : row.dateCode;
                }
                if (!this.hostLot) {
                    row.lotCode = this.lotCode ? this.lotCode.toUpperCase() : row.lotCode;
                }
                if (!this.hostHeat) {
                    row.heatCode = this.heatCode ? this.heatCode.toUpperCase() : row.heatCode;
                }
                if (!this.hostInventoryItemNumber) {
                    row.inventoryItemNumber = this.inventoryItemNumber ? this.inventoryItemNumber.toUpperCase() : row.inventoryItemNumber;
                }
                if (this.domain.riSetup.editExpirDate == 'T') {
                    row.shelfLifeExpire = this.shelfLifeExpire ? this.shelfLifeExpire : row.shelfLifeExpire;
                }
                if (!this.isSerialized()) {
                    if (this.manufacturer) {
                        row.manufacturer = this.manufacturer;
                        row.manufacturerDesc = this.manufacturerDesc;
                    }
                    if (!this.hostTrace) {
                        row.traceCode = this.traceCode ? this.traceCode : row.traceCode;
                    }
                }
            }
            this.clearTraceableFields();
            dataGrid.refresh();
        }
    }

    traceability() {
        if (this.isSerialized()) {
            $log.info("traceability serialized screen");
            this.traceabilityTitle = this.vari[0].SERIALIZED_TRACEABLE_TITLE;
        } else {
            $log.info("traceability non-serialized screen");
            this.traceabilityTitle = this.vari[0].NONSERIAL_TRACEABLE_TITLE;
        }
        if (!this.ipTraceGridConfig) {
            this.ipTraceGridConfig = this.getTraceGridConfig(this.vari[0], true);
        }
    }

    getTraceGridConfig(lang, isSerialized) {
        let gridConfig = new GridController().getGridDefaultConfig();

        // if (isSerialized) {
        //     gridConfig.columns = this.RITraceabilityService.getSerializedColumns(lang);
        // } else {
        //     gridConfig.columns = this.RITraceabilityService.getNonSerialColumns(lang);
        // }
        gridConfig.columns = this.RITraceabilityService.getAllColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.height = 360;
        gridConfig.selection = {
            "mode":           'multiple',
            "allowSelectAll": true,
            "selectAllMode":  'allPages'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'manufacturer') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.manufacturer) {
                            container.append(`${options.data.manufacturer} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openManufacturerFindForm(${options.rowIndex})"></i>`)(self.scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.manufacturer,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openManufacturerFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                }
            });
        };

        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.lotCode ) {
                e.newData.lotCode = e.newData.lotCode ? e.newData.lotCode.toUpperCase() : null;
            }
            if ( e.newData.dateCode ) {
                e.newData.dateCode = e.newData.dateCode ? e.newData.dateCode.toUpperCase() : null;
            }
            if ( e.newData.heatCode ) {
                e.newData.heatCode = e.newData.heatCode ? e.newData.heatCode.toUpperCase() : null;
            }
            if (e.newData.inventoryItemNumber) {
                let gridCountInventoryItemNumber = this.riTraceGridData.filter((f) => f.inventoryItemNumber == e.newData.inventoryItemNumber);
                if (gridCountInventoryItemNumber.length > 0) {
                    e.newData.inventoryItemNumber = null;
                    // Going to need to create a custom warning modal for this.
                    this.warningMessage = this.vari[0].RI_INVENTORY_ITEM_NUMBER_DUPLICATE;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            if ( e.data.lotCode ) {
                e.data.lotCode = e.data.lotCode ? e.data.lotCode.toUpperCase() : null;
            }
            if ( e.data.dateCode ) {
                e.data.dateCode = e.data.dateCode ? e.data.dateCode.toUpperCase() : null;
            }
            if ( e.data.heatCode ) {
                e.data.heatCode = e.data.heatCode ? e.data.heatCode.toUpperCase() : null;
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedTrace = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 1) {
                this.inventoryItemNumber = null;
                this.disableInventoryItemNumberField = true;
            } else {
                this.disableInventoryItemNumberField = false;
            }
        };

        gridConfig.onEditingStart = (row) => {
            this.currentSelectedTrace = row.data;
            this.changeSelectedRow();
            if ((row.data.action && row.data.action != 'O') || (
                this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.traceFromHost && !this.isRIFromHostAndTracedByInventory() && row.column && row.column.dataField == 'qtySn')) {
                row.cancel = true;
            }
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            $log.debug('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectAll();
            }
        };
        // if (isSerialized) {
        gridConfig.stateStoring = initGridStateStoring( self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameSerialized );
        // } else {
        //     gridConfig.stateStoring = initGridStateStoring( self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameNonSerialized );
        // }
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameSerialized, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        dataGrid.selectRows(this.currentSelectedTrace, false);
    }

    addTraceRow() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);

        if (!this.shelfLifeExpire) {
            this.shelfLifeExpire =
            ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null);
        }

        let newTrace = {
            "tempKey":         this.RiTraceCount++,
            "shelfLifeExpire": this.shelfLifeExpire,
            "isNew":           true
        };
        this.riTraceGridData.push(newTrace);
        this.currentSelectedTrace = newTrace;
        dataGrid.refresh();
        this.changeSelectedRow();
    }

    removeTraceRow() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let idx = this.riTraceGridData.findIndex(function (tran) {
            return tran === selectedRows[0];
        });
        if (this.riTraceGridData[idx]
            && (this.riTraceGridData[idx].action == 'O' || this.riTraceGridData[idx].isNew)
            && (this.riTraceGridData[idx] && !this.riTraceGridData[idx].hostOrderNumber)
            && !this.riTraceGridData[idx].beginningSn) {
            this.riTraceGridData.splice(idx, 1);
            dataGrid.refresh();
        }
    }

    openManufacturerFindForm(rowIndex = null) {
        if (!this.isViewOnly) {
            if (rowIndex != null) {
                this.clickedRow = this.riTraceGridData[rowIndex];
            } else {
                this.clickedRow = null;
            }
            openManufacturerFindForm(this);
            angular.element('#manufacturerQuery').modal('show');
        }
    }
    manufacturerFindFormGridClickOK(data) {
        if (data && data.length > 0) {
            let record = data[0];
            if (this.clickedRow) {
                this.clickedRow.manufacturer = record.manufacturer;
                this.clickedRow.manufacturerDesc = record.manufacturerDesc;
            } else {
                this.manufacturer = record.manufacturer;
                this.manufacturerDesc = record.manufacturerDesc;
            }
            angular.element('#manufacturerQuery').modal('hide');
        }
    }

    cantDeleteTrace() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        let selectedRows = this.isNullOrUndefined(dataGrid) ? [] : dataGrid.getSelectedRowsData();
        if (this.isNullOrUndefined(selectedRows) || selectedRows.length < 1) {
            return true;
        }

        let cantDelet = false;
        for (let row of selectedRows) {
            cantDelet = this.isSerialized() || (row && row.action && row.action != 'O') || (row && row.hostOrderNumber);
            if (cantDelet) {
                break;
            }
        }
        return cantDelet;
    }

    isRIFromHostAndTracedByInventory() {
        let traceFromHost = this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
        return traceFromHost.find(item => item.trim() == "LOT") && this.domain.modifiedRiIdentRec.traceByInventoryItemNumber === "T";
    }
}

export function openRITraceabilityModal(childModal, { parentscope,
    saveevent,
    confirmModalYesEvent,
    confirmModalNoEvent,
    warningModalOkEvent } = {}, parentDomain) {
    ritc.riTraceGridData = [];
    if (childModal) {
        angular.element('#riTraceabilityModal').modal( { "backdrop": false } );
    }
    angular.element('#riTraceabilityModal').modal('show');

    ritc.domain = parentDomain ? parentDomain : ritc.riDomain;

    ritc.loadTraceableGrid(parentscope,
        saveevent,
        confirmModalYesEvent,
        confirmModalNoEvent,
        warningModalOkEvent);
}

export default RITraceabilityController;
