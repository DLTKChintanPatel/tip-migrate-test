// LINT_TAG 20EFD5D8DD493A7C400E5C1C2632D8D925916880A3B964B3DEDE8024DA1DB5D6
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from './../../receivingInspection.controller';
import GridController from '../../..//grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';

var rias;
class RIAssociatedSubTierSuppliersListingController extends ReceivingInspectionController {
    constructor(RIAssociatedSubTierSuppliersListingService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile) {
        super("riAssociatedSubTier", receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.$compile = $compile;
        this.RIAssociatedSubTierSuppliersListingService = RIAssociatedSubTierSuppliersListingService;
        this.associatedSubTierSuppliersGridContainer = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER;
        this.associatedSubTierSuppliersGridGenericName = this.enums.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME;
        rias = this;
        this.isCreatingNewRecord = false;
        this.allValidSupplier = [];
        this.assocaitedSubTierSuppliersGridConfig = this.getAssociatedSubTierSupplierGridConfig(this);
    }

    clickOK() {
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        dataGrid.saveEditData().then(() => {
            this.domain.currentSelectedAssociatedSubTierSuppliers = [];
            if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
                this.domain.riAssociatedSubTierSuppliersGridData.forEach(item => {
                    if (item.associatedToReceipt === true) {
                        this.domain.currentSelectedAssociatedSubTierSuppliers.push(item);
                    }
                });
            }

            this.saveChangesOK(this.domain.currentSelectedAssociatedSubTierSuppliers).then(res => {
                if (res === true) {
                    if (this.screenName === 'RIInitiation') {
                        this.domain.saveRiSubTiersFromInitiation = true;
                        angular.element('#selectassociatedsubtiersupplier').modal('hide');
                        angular.element('#riinitiationmodal').modal('show');
                    } else {
                        this.domain.saveRiSubTiersFromInitiation = false;
                        angular.element('#selectassociatedsubtiersupplier').modal('hide');
                        this.parentscope[this.okfunction]();
                    }
                }
            });
        });
    }

    clickCancel() {
        this.domain.saveRiSubTiersFromInitiation = false;
        this.domain.riAssociatedSubTierSuppliersGridData = [];
        angular.element('#selectassociatedsubtiersupplier').modal('hide');
        this.parentscope[this.cancelfunction]();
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
            "mode": 'single'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // let dataGrid = getGridInstance(self.associatedSubTierSuppliersGridContainer);
            // dataGrid.selectRows(e.selectedRowKeys);
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == 'supplierName') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.supplierName = args.value;
                };
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                if (e.data.isNew === true) {
                    self.selectedSubTierRecord = e.data;
                    e.component.columnOption("supplierNumber", "allowEditing", true);
                    e.component.columnOption("supplierName", "allowEditing", true);
                } else {
                    e.component.columnOption("supplierNumber", "allowEditing", false);
                    e.component.columnOption("supplierName", "allowEditing", false);
                }
                self.selectedSubTierRecordIndex = self.domain.riAssociatedSubTierSuppliersGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.selectedSubTierRecordIndex);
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
                                    let element = self.getValidSupplierName(options.row.data.supplierNumber);
                                    if (element) {
                                        options.data.supplierName = element.vName;
                                        options.data.supplierStatus = element.supplierStatus;
                                        options.data.mrpstatus = element.vStatus;
                                    }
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

    getAssociatedSubTierSuppliersGridColumns(self) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'associatedToReceipt',
                "dataType":     "boolean",
                "allowEditing": true,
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
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      self.vari[0].SM_SUPPLIER_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'mrpstatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      self.vari[0].SM_MRP_STATUS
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
            "newSubTierId":        this.id++
        };

        this.domain.riAssociatedSubTierSuppliersGridData.push(newSubTierRecord);
        this.selectedSubTierRecord = newSubTierRecord;
        this.selectedSubTierRecordIndex = this.domain.riAssociatedSubTierSuppliersGridData.length - 1;
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedSubTierRecordIndex);

        if (this.allValidSupplier == null || this.allValidSupplier.length <= 0) {
            this.getAllValidSupplier();
        }
    }

    getAllValidSupplier() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSupplierList(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.allValidSupplier = data.data.gVendorDataList ? data.data.gVendorDataList : [];
            }
        });
    }

    getValidSupplierName(value) {
        let element = this.allValidSupplier.find(item => {
            if (item.supplierNumber === value) {
                return item;
            }
        });
        return element;
    }

    deleteDisable() {
        let currentSelectedRecord = [];
        let dataGrid = getGridInstance(this.associatedSubTierSuppliersGridContainer);
        if (dataGrid) {
            currentSelectedRecord = dataGrid.getSelectedRowsData();
        }
        return !(this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0
                    && currentSelectedRecord && currentSelectedRecord.length == 1);
    }

    validateNewRiSubTiers(riSubTierList) {
        let subTierList = riSubTierList.filter(item => (item.isNew && item.associatedToReceipt))
            .map(item => item.supplierNumber);
        if (subTierList.length > 0) {
            let params = {
                "supplierNumList": [ ... new Set(subTierList) ],
                "businessUnit":    this.userData.businessUnit
            };
            return this.dataService.validateGVendor(params).then(data => {
                if (data.data.suppliers != null && data.data.suppliers.length > 0) {
                    riSubTierList.forEach(item => {
                        let supplier = data.data.suppliers.filter(item2 => item2.vnumber === item.supplierNumber).shift();
                        if (supplier) {
                            item.supplierName = supplier.vname;
                        }
                    });
                }
                this.setSupplierNumberOrName(riSubTierList);
                if (!data.data.isValid && data.data.message == "THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE") {
                    let warnMessage = this.vari[0].THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE;
                    return this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            return false;
                        }
                    });
                } else if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (data.data.isValid) {
                    return true;
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve(true);
            });
        }
    }

    setSupplierNumberOrName(riSubTierList) {
        return new Promise( (resolve, reject) => {
            for (let i = 0; i < riSubTierList.length; i++) {
                let item = riSubTierList[i];
                if (this.isNullOrEmpty(item.supplierNumber)) {
                    item.supplierNumber = item.supplierName.substring(0, 29).toUpperCase();
                }
                if (this.isNullOrEmpty(item.supplierName)) {
                    item.supplierName = item.supplierNumber;
                }
            }
            resolve(true);
        });
    }

    checkSupplierNumberOrName(riSubTierList) {
        let valid = true;
        for (let i = 0; i < riSubTierList.length; i++) {
            let item = riSubTierList[i];
            if (this.isNullOrEmpty(item.supplierNumber) && this.isNullOrEmpty(item.supplierName)) {
                valid = false;
                break;
            }
        }

        return new Promise((resolve, reject) => {
            if (valid === false) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_SUPPLIER_NUMBER_OR_SUPPLIER_NANE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        resolve(false);
                    });
            } else {
                resolve(true);
            }
        });
    }

    saveChangesOK(riSubTierList) {
        return this.checkSupplierNumberOrName(riSubTierList).then(res => {
            if (res === true) {
                return this.validateNewRiSubTiers(riSubTierList);
            } else {
                return false;
            }
        });
    }

    deleteSubTier() {
        let currentSelectedRecordToDelete = getGridInstance(this.associatedSubTierSuppliersGridContainer).getSelectedRowsData();
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0
            && currentSelectedRecordToDelete) {
            let index = this.domain.riAssociatedSubTierSuppliersGridData.indexOf(currentSelectedRecordToDelete[0]);
            if (index != -1) {
                this.domain.riAssociatedSubTierSuppliersGridData.splice(index, 1);
            }
        }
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

export function openRIAssociatedSubTierSuppliersListingModal(screenName) {
    angular.element('#selectassociatedsubtiersupplier').modal('show');
    rias.isFirstTime = true;
    rias.screenName = screenName;
    rias.id = 0;
}

export default RIAssociatedSubTierSuppliersListingController;
