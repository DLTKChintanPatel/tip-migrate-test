// LINT_TAG 72EA4FE0EC6F3D10FBE7BA74704C59348D6BDAE914CBA2A8CCA8587CF7A44A52

'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import TreeListController, { getTreeListInstance } from "../../treeList/treeList.controller";

import Enums from '../../common/enums';

var parentScope = {};
var childScope = {};

class Ca6mPopUpController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService) {
        this.name = 'ca6mPopUp';
        this.dataService = dataService;
        this.scope = $scope;
        this.ca6mPopUpGridContainer = 'ca6mPopUpGridContainer';
        this.ca6mPopUpAddCodesGridContainer = 'ca6mPopUpAddCodesGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
    }

    initialize() {
        this.ca6mPopUpGridConfig = this.getCa6mPopUpGridConfig();
        this.ca6mPopupGridData = [];
        this.ca6mPopupData = [];
        this.ca6mPopupCodes = [];
        this.selectedRows = [];
        this.selecedRowKeys = [];
        this.primaryCauseList = [];
        this.secondaryCauseList = [];
        this.tertiaryCauseList = [];
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.isStatusViewOnly = parentScope.isStatusViewOnly;
        this.getPopupData();
    }

    getCa6mPopUpGridConfig() {
        let self = this;
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.getCa6mPopUpGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.onContentReady = (e) => {
            let treeList = getTreeListInstance(this.ca6mPopUpGridContainer);
            treeList.option('selection.mode', 'single');
            if (self.selectedRowKeys && self.selectedRowKeys.length > 0) {
                if (self.expandRowKey && self.expandRowKey.length > 0) {
                    self.expandRowKey.forEach(key => e.component.expandRow(key));
                    self.expandRowKey = [];
                }
                e.component.selectRows(self.selectedRowKeys, false);
                self.selectedRows = e.component.getSelectedRowsData();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            self.selectedRows = event.selectedRowsData;
            self.selectedRowKeys = [];
            self.selectedRows.forEach(record => self.selectedRowKeys.push(record.gDllCodesPk));
        };
        return treeListConfig;
    }

    getCa6mPopUpAddCodesGridConfig() {
        let self = this;
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.getCa6mPopUpGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.onContentReady = (e) => {
            let treeList = getTreeListInstance(self.ca6mPopUpAddCodesGridContainer);
            treeList.option('selection.mode', 'single');
            if (self.ca6mPopupAddCodesGridData && self.ca6mPopupAddCodesGridData.length > 0) {
                e.component.selectRows([ self.ca6mPopupAddCodesGridData[0].gDllCodesPk ], false);
                e.component.expandRow(self.ca6mPopupAddCodesGridData[0].gDllCodesPk);
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            this.addCauseSelectedRows = event.selectedRowsData;
        };
        return treeListConfig;
    }

    getCa6mPopUpGridColumns(lang) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'codeId',
                "caption":   lang.CA_6M_POPUP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'codeDesc',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    clickCa6mPopUpOkFunction() {
        // if (this.ca6mPopupData.primaryCause != null && this.ca6mPopupData.primaryCause > 0) {
        let params = {
            "ca6MPopupCodes": this.ca6mPopupCodes,
            "ca6MPopupData":  this.ca6mPopupData
        };
        this.dataService.saveCa6MPopupData(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                angular.element('#ca6mPopUpForm').modal('hide');
            }
        });
        // }
        //  else {
        //     this.showWarningMessage("SELECT_PRIMARY_CAUSE");
        // }
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params = {
            "casn":         parentScope.caRecord.casn,
            "businessUnit": parentScope.caRecord.businessUnit
        };
        if (parentScope.caLineItem) {
            params.caLetter = parentScope.caLineItem.caLetter;
        } else {
            params.caLetter = " ";
        }
        this.dataService.getCa6MPopupData(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.ca6mPopupCodes = data.data.ca6MPopupCodes;
                this.populatePopupGridData();
                this.ca6mPopupData = data.data.ca6MPopupData;
                if (this.ca6mPopupData == null) {
                    this.ca6mPopupData = {
                        "casn":           parentScope.caRecord.casn,
                        "businessUnit":   parentScope.caRecord.businessUnit,
                        "primaryCause":   0,
                        "secondaryCause": 0,
                        "tertiaryCause":  0
                    };
                    if (parentScope.caLineItem) {
                        this.ca6mPopupData.caLetter = parentScope.caLineItem.caLetter;
                    } else {
                        this.ca6mPopupData.caLetter = " ";
                    }
                }
                this.setupCauseSelections();
            }
        });
    }

    populatePopupGridData(toBeSelected) {
        this.ca6mPopupGridData = [];
        let gridCodes = this.ca6mPopupCodes.filter(allCodes => allCodes.selected == "T");
        gridCodes.forEach(item => {
            this.ca6mPopupGridData.push(item);
        });
        if (toBeSelected) {
            this.selectedRowKeys = [];
            this.selectedRowKeys.push(toBeSelected);
            let selectedRecord = this.ca6mPopupGridData.find(record => record.gDllCodesPk == toBeSelected);
            if (selectedRecord && selectedRecord.parentPk != 0) {
                this.expandRowKey = [];
                this.findRowKeyToExpand(selectedRecord);
            }
        }
    }

    findRowKeyToExpand(currentRow) {
        if (currentRow.parentPk == 0) {
            this.expandRowKey.push(currentRow.gDllCodesPk);
        } else {
            let previousRow = this.ca6mPopupGridData.find(record => record.gDllCodesPk == currentRow.parentPk);
            this.expandRowKey.push(previousRow.gDllCodesPk);
            this.findRowKeyToExpand(previousRow);
        }
    }

    setupCauseSelections() {
        this.primaryCauseList = [ { "value": 0, "label": "" } ];
        this.secondaryCauseList = [ { "value": 0, "label": "" } ];
        this.tertiaryCauseList = [ { "value": 0, "label": "" } ];

        this.ca6mPopupGridData.forEach(item => {
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.secondaryCause && item.gDllCodesPk != this.ca6mPopupData.tertiaryCause) {
                this.primaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.primaryCause && item.gDllCodesPk != this.ca6mPopupData.tertiaryCause) {
                this.secondaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
            if (item.selected == "T" && item.canSelect == "T" && item.gDllCodesPk != this.ca6mPopupData.primaryCause && item.gDllCodesPk != this.ca6mPopupData.secondaryCause) {
                this.tertiaryCauseList.push({ "value": item.gDllCodesPk, "label": item.codeDesc });
            }
        });
    }

    dataModified() {
        this.recordEdited = true;
        this.saveDataDisable = false;
        this.ca6mPopupData.whoModified = this.userData.loginId;
        this.setupCauseSelections();
    }

    addCause() {
        this.addCodeData = null;
        this.codeTypeOptions = [];
        this.lookupKeys = [];
        this.addCauseSelectedRows = null;
        let parentRecords = this.ca6mPopupCodes.filter(parentRecord => parentRecord.parentPk == 0 && parentRecord.rStatus == "A");
        parentRecords.forEach(item => {
            this.codeTypeOptions.push(item);
        });
        angular.element('#addCa6MCauseModalCodeTypeSelect').modal('show');
    }

    addCauseCodeNextClick() {
        if (this.addCodeData == null) {
            this.showWarningMessage("SELECT_A_RECORD");
        } else {
            this.addCauseSelectedRows = [];
            this.ca6mPopUpAddCodesGridConfig = this.getCa6mPopUpAddCodesGridConfig();
            this.ca6mPopupAddCodesGridData = [];
            this.ca6mPopupAddCodesGridData.push(this.addCodeData);
            this.lookupKeys.push(this.addCodeData.gDllCodesPk);
            this.getAddCodesGridData(this.lookupKeys);
            angular.element('#addCa6MCauseModalCodeTypeSelect').modal('hide');
            angular.element('#addCa6MCauseModalCodeTreeView').modal('show');
        }
    }

    addCauseOkClick() {
        let dataGrid = getTreeListInstance(this.ca6mPopUpAddCodesGridContainer);
        let selectedCauseRows = dataGrid.getSelectedRowsData();
        if (selectedCauseRows == null || selectedCauseRows.length == 0) {
            this.showWarningMessage("SELECT_A_RECORD");
        } else {
            selectedCauseRows[0].selected = "T";
            selectedCauseRows[0].updated = "A";
            this.updateSelectedRecords(selectedCauseRows[0].parentPk);
            angular.element('#addCa6MCauseModalCodeTreeView').modal('hide');
            this.populatePopupGridData(selectedCauseRows[0].gDllCodesPk);
            this.dataModified();
        }
    }

    updateSelectedRecords(lookupKey) {
        if (lookupKey != null && lookupKey != 0) {
            let parentRecord = this.ca6mPopupCodes.filter(parentRecord => parentRecord.gDllCodesPk == lookupKey);
            parentRecord[0].selected = "T";
            parentRecord[0].updated = "A";
            this.updateSelectedRecords(parentRecord[0].parentPk);
        }
    }

    getAddCodesGridData(lookupKeyList) {
        this.lookupKeys = [];
        lookupKeyList.forEach(item => {
            let childRecords = this.ca6mPopupCodes.filter(childRecord => childRecord.parentPk == item);
            childRecords.forEach(child => {
                this.lookupKeys.push(child.gDllCodesPk);
                this.ca6mPopupAddCodesGridData.push(child);
            });
        });
        if (this.lookupKeys.length > 0) {
            this.getAddCodesGridData(this.lookupKeys);
        }
    }

    removeCause() {
        this.lookupKeys = [];
        this.lookupKeys.push(this.selectedRows[0].gDllCodesPk);
        this.selectedRows[0].selected = "F";
        this.selectedRows[0].updated = "D";

        if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.primaryCause) {
            this.ca6mPopupData.primaryCause = 0;
        } else if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.secondaryCause) {
            this.ca6mPopupData.secondaryCause = 0;
        } else if (this.selectedRows[0].gDllCodesPk == this.ca6mPopupData.tertiaryCause) {
            this.ca6mPopupData.tertiaryCause = 0;
        }

        this.updateRemovedRecords(this.lookupKeys);
        this.populatePopupGridData();
        this.dataModified();
    }

    updateRemovedRecords(lookupKeyList) {
        this.lookupKeys = [];
        lookupKeyList.forEach(item => {
            let childRecords = this.ca6mPopupCodes.filter(childRecord => childRecord.parentPk == item);
            childRecords.forEach(child => {
                this.lookupKeys.push(child.gDllCodesPk);
                child.selected = "F";
                child.updated = "D";
                if (child.gDllCodesPk == this.ca6mPopupData.primaryCause) {
                    this.ca6mPopupData.primaryCause = 0;
                } else if (child.gDllCodesPk == this.ca6mPopupData.secondaryCause) {
                    this.ca6mPopupData.secondaryCause = 0;
                } else if (child.gDllCodesPk == this.ca6mPopupData.tertiaryCause) {
                    this.ca6mPopupData.tertiaryCause = 0;
                }
            });
        });
        if (this.lookupKeys.length > 0) {
            this.updateRemovedRecords(this.lookupKeys);
        }
    }
}

export function openCa6mPopUp(pageScope) {
    parentScope = pageScope;

    childScope.initialize();
}

export default Ca6mPopUpController;