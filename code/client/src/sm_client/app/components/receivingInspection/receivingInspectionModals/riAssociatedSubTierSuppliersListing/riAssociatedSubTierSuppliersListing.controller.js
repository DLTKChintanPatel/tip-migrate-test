// LINT_TAG C6D100C231C0ADC802A25C6AF3B1D54AC170FE43A55D95541748CC6A85458BC2
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from './../../receivingInspection.controller';
import GridController from '../../..//grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';

var rias;
class RIAssociatedSubTierSuppliersListingController extends ReceivingInspectionController {
    constructor(RIAssociatedSubTierSuppliersListingService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile) {
        super("riAssociatedSubTier", receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.$compile = $compile;
        this.RIAssociatedSubTierSuppliersListingService = RIAssociatedSubTierSuppliersListingService;
        this.receivingInspectionService = receivingInspectionService;
        this.associatedSubTierSuppliersGridContainer = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER;
        this.associatedSubTierSuppliersGridGenericName = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME;
        rias = this;
        this.isCreatingNewRecord = false;
        this.messageDialogBoxService = messageDialogBoxService;
        this.assocaitedSubTierSuppliersGridConfig = this.getAssociatedSubTierSupplierGridConfig(this);
    }

    clickOK() {
        if (this.isCreatingNewRecord) {
            var warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        angular.element('#selectassociatedsubtiersupplier').modal('hide');
        this.saveNewSubTiersToDb().then(res => {
            this.domain.currentSelectedAssociatedSubTierSuppliers = getGridInstance(this.associatedSubTierSuppliersGridContainer).getSelectedRowsData();
            this.parentscope[this.okfunction]();
        });
    }

    clickCancel() {
        angular.element('#selectassociatedsubtiersupplier').modal('hide');
        this.parentscope[this.cancelfunction]();
    }

    loadAssociatedSubTierSuppliersData() {

    }

    getAssociatedSubTierSupplierGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = self.getAssociatedSubTierSuppliersGridColumns(self);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            if (this.isFirstTime) {
                dataGrid.selectRowsByIndexes(this.domain.associatedSubtiersIndices);
                this.isFirstTime = false;
            }
            // let selectedRowsData = dataGrid.getSelectedRowsData();
            // for (var i = 0; i < this.domain.riAssociatedSubTierSuppliersGridData.length; i++) {
            //     let findIndex = selectedRowsData.findIndex(record => record.supplierNumber === this.domain.riAssociatedSubTierSuppliersGridData[i].supplierNumber);

            //     if (findIndex == -1) {
            //         this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = false;
            //     } else {
            //         this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = true;
            //     }
            // }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            if (e.currentSelectedRowKeys.length > 0) {
                e.currentSelectedRowKeys.forEach(record => {
                    let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                    if (index != -1) {
                        if (!this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt) {
                            this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = true;
                        }
                    }
                });
            }
            if (e.currentDeselectedRowKeys.length > 0) {
                e.currentDeselectedRowKeys.forEach(record => {
                    let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                    if (index != -1) {
                        if (this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt) {
                            this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = false;
                        }
                    }
                });
            }
            dataGrid.selectRows(e.selectedRowKeys);
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "supplierNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.supplierNumber = args.value.toUpperCase();
            //     };
            // }
            if (e.dataField == 'supplierName') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.supplierName = args.value;
                };
            }
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                if (e.data.isNew === true) {
                    e.component.columnOption("supplierNumber", "allowEditing", true);
                    e.component.columnOption("supplierName", "allowEditing", true);
                    e.component.columnOption("supplierStatus", "allowEditing", false);
                    e.component.columnOption("mrpstatus", "allowEditing", false);
                } else {
                    e.component.columnOption("supplierNumber", "allowEditing", false);
                    e.component.columnOption("supplierName", "allowEditing", false);
                }
                if (e.data.isNew === true) {
                    self.selectedSubTierRecordIndex = self.domain.riAssociatedSubTierSuppliersGridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedSubTierRecordIndex);
                }
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.supplierNumber) {
                            container.append(`${options.data.supplierNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.supplierNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSupplierFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                }
            });
        };

        return gridConfig;
    }

    /*updateValues(e) {
        if (e.currentSelectedRowKeys.length > 0) {
            e.currentSelectedRowKeys.forEach(record => {
                let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                if (index != -1) {
                    this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = true;
                }
            });
        }
        if (e.currentDeselectedRowKeys.length > 0) {
            e.currentDeselectedRowKeys.forEach(record => {
                let index = this.domain.riAssociatedSubTierSuppliersGridData.findIndex(row => row.supplierNumber === record.supplierNumber);
                if (index != -1) {
                    this.domain.riAssociatedSubTierSuppliersGridData[index].associatedToReceipt = false;
                }
            });
        }
    }*/

    getAssociatedSubTierSuppliersGridColumns(self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'associatedToReceipt',
                "dataType":     "boolean",
                "allowEditing": false,
                "caption":      self.vari[0].ASSOCIATED_TO_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SUPPLIER_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'tier',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      self.vari[0].TIER
            },
            {
                "alignment":     'center',
                "dataField":     'supplierNumber',
                "cssClass":      'readonly',
                "caption":       self.vari[0].SUPPLIER_NUMBER,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SM_SUPPLIER_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'mrpstatus',
                "cssClass":  'readonly',
                "caption":   self.vari[0].SM_MRP_STATUS
            },
        ];
        return columns;
    }

    addNewRecord() {
        this.isCreatingNewRecord = true;
        let newSubTierRecord = {
            "isNew":               true,
            "associatedToReceipt": true,
            "supplierName":        null,
            "tier":                null,
            "supplierNumber":      null,
            "supplierStatus":      null,
            "mrpstatus":           null,
            "businessUnit":        this.userData.businessUnit,
            "siteCode":            this.domain.currentSelectedRI.siteCode,
            "toSave":              true
        };
        this.domain.riAssociatedSubTierSuppliersGridData.push(newSubTierRecord);
        this.selectedSubTierRecord = newSubTierRecord;
        this.selectedSubTierRecordIndex = this.domain.riAssociatedSubTierSuppliersGridData.length - 1;
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 1) {
            for (var i = 0; i < (this.domain.riAssociatedSubTierSuppliersGridData.length - 1); i++) {
                let gridRecord = this.domain.riAssociatedSubTierSuppliersGridData[i];
                if (gridRecord.associatedToReceipt && gridRecord.associatedToReceipt == true) {
                    newSubTierRecord.associatedToReceipt = false;
                }
            }
        }
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedSubTierRecordIndex);
    }

    deleteDisable() {
        let currentSelectedRecord = [];
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        if (dataGrid) {
            currentSelectedRecord = dataGrid.getSelectedRowsData();
        }
        return !(currentSelectedRecord && currentSelectedRecord.length == 1 && currentSelectedRecord[0].toSave === true && this.isCreatingNewRecord === false);
    }

    validSupplier() {
        if (this.selectedSubTierRecord) {
            if (this.isNullOrEmpty(this.selectedSubTierRecord.supplierNumber)) {
                this.selectedSubTierRecord.supplierNumber = this.selectedSubTierRecord.supplierName.substring(0, 29).toLocaleUpperCase();
            }
            if (this.isNullOrEmpty(this.selectedSubTierRecord.supplierName)) {
                this.selectedSubTierRecord.supplierName = this.selectedSubTierRecord.supplierNumber;
            }

            let params = {
                "vnumber":      this.selectedSubTierRecord.supplierNumber,
                "businessUnit": this.selectedSubTierRecord.businessUnit
            };
            return this.dataService.getGVendorRecord(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (data.data.gvendor && data.data.gvendor.vname == this.selectedSubTierRecord.supplierName) {
                    return true;
                } else {
                    return false;
                }
            });
        } else {
            this.deleteSubTier();
            var deferred = this.$q.defer();
            deferred.resolve( [] );
            return deferred.promise;
        }
    }

    saveLocallySubTier() {
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
            this.domain.riAssociatedSubTierSuppliersGridData.forEach(item => {
                if (item.isNew === true) {
                    item.isNew = false;
                    this.selectedSubTierRecord = {};
                    this.isCreatingNewRecord = false;
                }
            });
        }
    }

    saveChanges() {
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        dataGrid.saveEditData().then(() => {
            if (this.isNullOrEmpty(this.selectedSubTierRecord.supplierNumber) && this.isNullOrEmpty(this.selectedSubTierRecord.supplierName)) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_SUPPLIER_NUMBER_OR_SUPPLIER_NANE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.validSupplier().then(res => {
                    if (res == false) {
                        let warnMessage = this.vari[0].THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE;
                        this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveLocallySubTier();
                            }
                        });
                    } else {
                        this.saveLocallySubTier();
                    }
                });
            }
        });
    }

    saveNewSubTiersToDb() {
        let newSubTierRecordToSave = [];
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
            this.domain.riAssociatedSubTierSuppliersGridData.forEach(item => {
                if (item.toSave === true) {
                    newSubTierRecordToSave.push(item);
                }
            });
        }
        let params = {
            "subtierSupplierList": newSubTierRecordToSave
        };
        return this.dataService.saveRiSubtierSuppliers(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    deleteSubTier() {
        let currentSelectedRecordToDelete = getGridInstance(this.associatedSubTierSuppliersGridContainer).getSelectedRowsData();
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0
            && currentSelectedRecordToDelete && currentSelectedRecordToDelete.length == 1) {
            let index = this.domain.riAssociatedSubTierSuppliersGridData.indexOf(currentSelectedRecordToDelete[0]);
            if (index != -1) {
                this.domain.riAssociatedSubTierSuppliersGridData.splice(index, 1);
            }
        }
    }

    cancelChanges() {
        if (this.isCreatingNewRecord) {
            this.domain.riAssociatedSubTierSuppliersGridData.splice(this.domain.riAssociatedSubTierSuppliersGridData.length - 1, 1);
            if (this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
                this.selectedSubTierRecordIndex = 0;
                let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
                dataGrid.selectRowsByIndexes(this.selectedSubTierRecordIndex);
            }
        }
        this.isCreatingNewRecord = false;
    }

    openSupplierFindForm(index) {
        if (this.domain.riAssociatedSubTierSuppliersGridData[index] == this.selectedSubTierRecord) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(rowData) {
        if (rowData) {
            this.selectedSubTierRecord.supplierNumber = rowData.supplierNumber;
            this.selectedSubTierRecord.supplierName = rowData.vName;
            this.selectedSubTierRecord.supplierStatus = rowData.supplierStatus;
            this.selectedSubTierRecord.mrpstatus = rowData.vStatus;
            this.selectedSubTierRecord.businessUnit = rowData.businessUnit;
        }
    }
}

export function openRIAssociatedSubTierSuppliersListingModal() {
    angular.element('#selectassociatedsubtiersupplier').modal('show');
    rias.isFirstTime = true;
    rias.loadAssociatedSubTierSuppliersData();
}

export default RIAssociatedSubTierSuppliersListingController;
