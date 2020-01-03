// LINT_TAG 6AAD543EA564F1794007C9C9E831292AF0892E4A6ECEE92EC86FAF40D062C53E
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, } from '../../../grid/grid.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';

var ritc;

class RITraceabilityController extends ReceivingInspectionController {
    constructor(RITraceabilityService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile) {
        super("RITraceability", RITraceabilityService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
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
    }

    loadTraceableGrid() {
        let self = this;
        this.traceability();
        this.riTraceGridData = this.objectIsEmpty(this.domain.modifiedRiIdentRec.transactList) ? [] : angular.copy(this.domain.modifiedRiIdentRec.transactList);
        setTimeout(function () {
            let dataGrid = getGridInstance(self.RTraceabilityGridContainer);
            if (self.isSerialized()) {
                dataGrid.beginUpdate();
                dataGrid.columnOption("beginningSn", "visible", true);
                dataGrid.columnOption("manufacturer", "visible", false);
                dataGrid.columnOption("manufacturerDesc", "visible", false);
                dataGrid.columnOption("systemLot", "visible", false);
                dataGrid.columnOption("traceCode", "visible", false);
                dataGrid.endUpdate();
            } else {
                dataGrid.beginUpdate();
                dataGrid.columnOption("beginningSn", "visible", false);
                dataGrid.columnOption("manufacturer", "visible", true);
                dataGrid.columnOption("manufacturerDesc", "visible", true);
                dataGrid.columnOption("systemLot", "visible", true);
                dataGrid.columnOption("traceCode", "visible", true);
                dataGrid.endUpdate();
            }
            dataGrid.refresh();
        }, 500);
        self.clearTraceableFields();
    }

    clearTraceableFields() {
        this.dateCode =  '';
        this.lotCode =  '';
        this.heatCode =  '';
        this.shelfLifeExpire = null;
    }

    clickOK() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        dataGrid.saveEditData().then(() => {
            this.parentscope[this.saveevent](angular.copy(this.riTraceGridData), true);
        });
    }

    defaultTraceable() {
        if (this.riTraceGridData) {
            for (let i = 0; i < this.riTraceGridData.length; i++) {
                if (this.dateCode) {
                    this.riTraceGridData[i].dateCode = this.dateCode.toUpperCase();
                } else {
                    delete this.riTraceGridData[i].dateCode;
                }
                if (this.lotCode) {
                    this.riTraceGridData[i].lotCode = this.lotCode.toUpperCase();
                } else {
                    delete this.riTraceGridData[i].lotCode;
                }
                if (this.heatCode) {
                    this.riTraceGridData[i].heatCode = this.heatCode.toUpperCase();
                } else {
                    delete this.riTraceGridData[i].heatCode;
                }
                if (this.shelfLifeExpire) {
                    this.riTraceGridData[i].shelfLifeExpire = this.shelfLifeExpire;
                } else {
                    delete this.riTraceGridData[i].shelfLifeExpire;
                }
            }
            this.dateCode = null;
            this.lotCode = null;
            this.heatCode = null;
            let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
            dataGrid.refresh();
        }
    }

    traceability() {
        if (this.isSerialized()) {
            $log.info("traceability serialized screen");
            this.traceabilityTitle = this.vari[0].SERIALIZED_TRACEABLE_TITLE;
            this.ipTraceGridConfig = this.getTraceGridConfig(this.vari[0], true);
        } else {
            this.traceabilityTitle = this.vari[0].NONSERIAL_TRACEABLE_TITLE;
            $log.info("traceability non-serialized screen");
            this.ipTraceGridConfig = this.getTraceGridConfig(this.vari[0], false);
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
        gridConfig.onRowClick = (e) => {
            this.currentSelectedTrace = e.data;
            this.changeSelectedRow();
        };
        gridConfig.onEditingStart = (row) => {
            this.currentSelectedTrace = row.data;
            this.changeSelectedRow();
            if (row.data.action && row.data.action != 'O') {
                row.cancel = true;
            }
        };

        if (isSerialized) {
            gridConfig.stateStoring = initGridStateStoring( self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameSerialized );
        } else {
            gridConfig.stateStoring = initGridStateStoring( self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameNonSerialized );
        }
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.RTraceabilityGridContainer, self.RIAddRemoveTraceabilityGridGenericNameNonSerialized, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        dataGrid.selectRows(this.currentSelectedTrace, false);
    }

    addTraceRow() {
        let dataGrid = getGridInstance(this.RTraceabilityGridContainer);
        let newTrace = {
            "tempKey": this.RiTraceCount++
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
        if (this.riTraceGridData[idx] && this.riTraceGridData[idx].action == 'O' && !this.riTraceGridData[idx].beginningSn) {
            this.riTraceGridData.splice(idx, 1);
            dataGrid.refresh();
        }
    }

    openManufacturerFindForm(data) {
        this.currentEditedRow = data;
        openManufacturerFindForm(this);
        angular.element('#manufacturerQuery').modal('show');
    }
    manufacturerFindFormGridClickOK(data) {
        let record = data[0];
        this.riTraceGridData[this.currentEditedRow].manufacturer = record.manufacturer;
        this.riTraceGridData[this.currentEditedRow].manufacturerDesc = record.manufacturerDesc;
        angular.element('#manufacturerQuery').modal('hide');
    }

    cantDeleteTrace() {
        return (this.isSerialized()) || (this.currentSelectedTrace && this.currentSelectedTrace.action != 'O');
    }
}

export function openRITraceabilityModal() {
    ritc.loadTraceableGrid();
    angular.element('#riTraceabilityModal').modal('show');
}

export default RITraceabilityController;
