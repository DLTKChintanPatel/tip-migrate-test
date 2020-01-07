// LINT_TAG BA95FF4D0E54C07247B53CF0BA52F3347D51E06494C0E82DF7773621B8DCA9FD
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../../common/enums';

var parentScope = {};
var childScope = {};

class CaSupplierRecoveryPopUpController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService) {
        this.name = 'caSupplierRecoveryPopUp';
        this.dataService = dataService;
        this.scope = $scope;
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
    }

    initialize() {
        this.caSupplierRecoveryContainer = this.enums.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER;
        this.caSupplierRecoveryGenericName = this.enums.POP_UP_78_SUPPLIER_RECOVERY_GENERIC_NAME;
        this.caSupplierRecoveryGridConfig = this.getCaSupplierRecoveryPopUpGridConfig();
        this.caSupplierRecoveryDetailGridData = [];
        this.caSupplierRecoveryPopupData = [];
        this.caSupplierRecoveryPopupCodes = [];
        this.caSupplierRecoveryPopupAuditData = [];
        this.caSupplierRecoveryDetailAuditData = [];
        this.newRec = 0;
        this.recordEdited = false;
        this.gridDataEdited = false;
        this.saveDataDisable = true;
        this.newGridRecord = false;
        this.isRecordReadOnly = parentScope.isStatusViewOnly;
        this.getPopupData();
    }

    getCaSupplierRecoveryPopUpGridColumns(lang) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'referenceDocument',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang.DOCUMENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.DOCUMENT_TYPE_DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'dateAdded',
                "caption":      lang.DATE_ADDED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang.ENTERED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    '',
                "caption":      lang.ENTERED_BY_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "dataType":  'number',
                "caption":   lang.LABOR_HOURS,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "dataType":  'number',
                "caption":   lang.LABOR_RATE,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment":    'center',
                "dataField":    'laborCost',
                "dataType":     'number',
                "caption":      lang.LABOR_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "dataType":  'number',
                "caption":   lang.OTHER_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "dataType":  'number',
                "caption":   lang.MATERIAL_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment":    'center',
                "dataField":    'totalCost',
                "dataType":     'number',
                "caption":      lang.TOTAL_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang.RECOVERY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "dataType":  'number',
                "caption":   lang.RECOVERED_AMOUNT,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'processedBy',
                "caption":   lang.PROCESSED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "caption":   lang.DATE_PROCESSED
            }
        ];
        return columns;
    }

    clickCaSupplierRecoveryPopUpOkFunction() {
        if (!this.gridDataEdited && this.recordEdited) {
            let params = {
                "caSupplierRecoveryPopupCodes": this.caSupplierRecoveryPopupCodes,
                "caSupplierRecoveryPopupData":  this.caSupplierRecoveryPopupData
            };
            this.dataService.saveCaSupplierRecoveryPopupData(params).then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                } else {
                    angular.element('#caSupplierRecoveryPopUpForm').modal('hide');
                }
            });
        } else {
            if (this.gridDataEdited) {
                this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
            }
        }
    }

    addSupplierRecoveryRecord() {
        this.gridDataEdited = true;
        this.newGridRecord = true;
        let params = {
            "referenceDocument": "",
            "documentType":      "",
            "dateAdded":         "",
            "description":       "",
            "enteredBy":         "",
            "laborHours":        "",
            "laborRate":         "",
            "laborCost":         "",
            "otherCost":         "",
            "materialCost":      "",
            "totalCost":         "",
            "recoveryStatus":    "I",
            "RecoveredAmount":   "",
            "processedBy":       "",
            "dateProcessed":     ""
        };
        this.caSupplierRecoveryDetailGridData.push(params);
        this.selectedRecordIndex = this.caSupplierRecoveryDetailGridData.length - 1;
        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
        this.newRec = this.selectedRecordIndex;
        let dataGrid = getGridInstance(this.caSupplierRecoveryContainer);
        dataGrid.selectRowsByIndexes(this.selectedRecordIndex);
    }

    confirmDeleteSupplierRecoveryRecord() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSupplierRecoveryRecord();
                }
            });
    }

    deleteSupplierRecoveryRecord() {
        let params = {
            "supplierRecoveryDetailRecord": [],
            "casn":                         parentScope.caLineItem.casn,
            "caLetter":                     parentScope.caLineItem.caLetter,
            "businessUnit":                 parentScope.caLineItem.businessUnit,
            "isDeleting":                   true
        };
        params.supplierRecoveryDetailRecord.push(this.selectedRecord);
        this.dataService.saveCaSupplierRecoveryPopupData(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.caSupplierRecoveryDetailGridData.splice(this.selectedRecordIndex, 1);
                if (this.caSupplierRecoveryDetailGridData.length > 0) {
                    if (this.selectedRecordIndex == 0) {
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                    } else {
                        this.selectedRecordIndex--;
                        this.newRec = this.selectedRecordIndex;
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                    }
                    this.caSupplierRecoveryPopupCodes = data.data.documentTypeList;
                    this.caSupplierRecoveryPopupData = data.data.caSupplierRecoveryPopupHeaderData || [];
                    this.caSupplierRecoveryDetailGridData = data.data.caSupplierRecoveryPopupDetailData;
                    this.caSupplierRecoveryPopupAuditData = data.data.caSupplierRecoveryPopupHeaderAuditData;
                    this.caSupplierRecoveryDetailAuditData =  data.data.caSupplierRecoveryPopupDetailAuditData;
                    getGridInstance(this.caSupplierRecoveryContainer).refresh();
                }
            }
        });
    }

    saveUpdateSupplierRecoveryRecord() {
        this.newRec = this.selectedRecordIndex;
        let params = {
            "supplierRecoveryDetailRecord": [ this.selectedRecord ],
            "casn":                         parentScope.caLineItem.casn,
            "caLetter":                     parentScope.caLineItem.caLetter,
            "businessUnit":                 parentScope.caLineItem.businessUnit,
            "isDeleting":                   false
        };
        this.dataService.saveCaSupplierRecoveryPopupData(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.caSupplierRecoveryDetailGridData.splice(this.selectedRecordIndex, 1);
                if (this.caSupplierRecoveryDetailGridData.length > 0) {
                    if (this.selectedRecordIndex == 0) {
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                    } else {
                        this.gridDataEdited = false;
                        this.newGridRecord = false;
                        this.caSupplierRecoveryPopupCodes = data.data.documentTypeList;
                        this.caSupplierRecoveryPopupData = data.data.caSupplierRecoveryPopupHeaderData || [];
                        this.caSupplierRecoveryDetailGridData = data.data.caSupplierRecoveryPopupDetailData;
                        this.caSupplierRecoveryPopupAuditData = data.data.caSupplierRecoveryPopupHeaderAuditData;
                        this.caSupplierRecoveryDetailAuditData =  data.data.caSupplierRecoveryPopupDetailAuditData;
                        getGridInstance(this.caSupplierRecoveryContainer).refresh();
                    }
                }
            }
        });
    }

    rowCancelChanges() {
        if (this.newGridRecord == true) {
            this.caSupplierRecoveryDetailGridData.splice(this.selectedRecordIndex, 1);
            if (this.caSupplierRecoveryDetailGridData.length > 0) {
                if (this.selectedRecordIndex == 0) {
                    this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                } else {
                    this.selectedRecordIndex--;
                    this.newRec = this.selectedRecordIndex;
                    this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                }
                let dataGrid = getGridInstance(this.caSupplierRecoveryContainer);
                dataGrid.selectRows(this.selectedRecord, false);
            }
        } else {
            this.selectedRecord = this.selectedRecordCopy;
            this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex] = this.selectedRecordCopy;
        }

        this.gridDataEdited = false;
        this.newGridRecord = false;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params = {
            "casn":         parentScope.caLineItem.casn,
            "caLetter":     parentScope.caLineItem.caLetter,
            "businessUnit": parentScope.caLineItem.businessUnit
        };
        this.dataService.getCaSupplierRecoveryPopupData(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.caSupplierRecoveryPopupCodes = data.data.documentTypeList;
                this.caSupplierRecoveryPopupData = data.data.caSupplierRecoveryPopupHeaderData || [];
                this.caSupplierRecoveryDetailGridData = data.data.caSupplierRecoveryPopupDetailData;
                this.caSupplierRecoveryPopupAuditData = data.data.caSupplierRecoveryPopupHeaderAuditData;
                this.caSupplierRecoveryDetailAuditData =  data.data.caSupplierRecoveryPopupDetailAuditData;
                getGridInstance(this.caSupplierRecoveryContainer).refresh();
                if (this.caSupplierRecoveryPopupData == null) {
                    this.caSupplierRecoveryPopupData = {
                        "caLetter":           parentScope.caLineItem.caLetter,
                        "caNumber":           parentScope.caRecord.canumber,
                        "supplier":           parentScope.caRecord.caSupplier,
                        "siteCode":           parentScope.caRecord.siteCode,
                        "totalCostIncurred":  0,
                        "recoveryPct":        0,
                        "totalLaborCost":     0,
                        "totalMaterial":      0,
                        "totalCostRecovered": 0,
                        "totalLabor":         0,
                        "totalOther":         0
                    };
                }
                if (this.caSupplierRecoveryPopupCodes.length == 0) {
                    this.showWarningMessage("NO_DOCUMENT_TYPE_CODES_EXIST");
                    this.isRecordReadOnly = true;
                }
            }
        });
    }

    dataModified() {
        this.recordEdited = true;
        this.saveDataDisable = false;
        this.caSupplierRecoveryPopupData.whoModified = this.userData.loginId;
    }

    getCaSupplierRecoveryPopUpGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getCaSupplierRecoveryPopUpGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRecordIndex = 0;
                self.selectedRecord = self.caSupplierRecoveryDetailGridData[self.selectedRecordIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.gridDataEdited == false) {
                self.selectedRecordIndex = self.caSupplierRecoveryDetailGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRecord = self.caSupplierRecoveryDetailGridData[self.selectedRecordIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRecordIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.isRecordReadOnly ) {
                self.disableDeleteButton = true;
                e.component.columnOption("referenceDocument", "allowEditing", false);
                e.component.columnOption("documentType", "allowEditing", false);
                e.component.columnOption("description", "allowEditing", false);
                e.component.columnOption("laborHours", "allowEditing", false);
                e.component.columnOption("laborRate", "allowEditing", false);
                e.component.columnOption("otherCost", "allowEditing", false);
                e.component.columnOption("materialCost", "allowEditing", false);
                e.component.columnOption("recoveryStatus", "allowEditing", false);
                e.component.columnOption("recoveredAmount", "allowEditing", false);
                e.component.columnOption("processedBy", "allowEditing", false);
                e.component.columnOption("dateProcessed", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("referenceDocument", "allowEditing", true);
                e.component.columnOption("documentType", "allowEditing", true);
                e.component.columnOption("description", "allowEditing", true);
                e.component.columnOption("laborHours", "allowEditing", true);
                e.component.columnOption("laborRate", "allowEditing", true);
                e.component.columnOption("otherCost", "allowEditing", true);
                e.component.columnOption("materialCost", "allowEditing", true);
                e.component.columnOption("recoveryStatus", "allowEditing", true);
                e.component.columnOption("recoveredAmount", "allowEditing", true);
                e.component.columnOption("processedBy", "allowEditing", true);
                e.component.columnOption("dateProcessed", "allowEditing", true);
            }
            if (self.gridDataEdited == false) {
                self.newRec = self.caSupplierRecoveryDetailGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRecordCopy = angular.copy(self.selectedRecord);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.caSupplierRecoveryDetailGridData.indexOf(e.data);
            if (self.gridDataEdited == true && index != self.selectedRecordIndex) {
                e.cancel = true;
            }
            self.gridDataCopyBeforeInserting = angular.copy(self.caSupplierRecoveryDetailGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'recoveryStatus') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'I', "value": 'In-Process' },
                            { "key": 'R', "value": 'Recovered' },
                            { "key": 'N', "value": 'Not Recovered' }
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "recoveryStatus") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.recoveryStatus = args.value ? args.value.toUpperCase() : "";
                    self.gridDataEdited = true;
                };
            } else if (e.dataField == "referenceDocument") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.referenceDocument = args.value ? args.value.toUpperCase() : "";
                    self.gridDataEdited = true;
                };
            } else if (e.dataField == "documentType") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.documentType = args.value ? args.value.toUpperCase() : "";
                    self.gridDataEdited = true;
                };
            }
        };
        return gridConfig;
    }
}

export function openCaSupplierRecoveryPopUp(pageScope) {
    parentScope = pageScope;

    childScope.initialize();
}

export default CaSupplierRecoveryPopUpController;
