// LINT_TAG 10AC8C9B9F1270C1B63BCB547DF07B9A5A20D555D2C2E09101788B33E801A9DA
'use strict';

import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupCmTypeRelController extends acSecurityGroupController {
    constructor(acSecurityGroupCmTypeRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupCmTypeRel', dataService, acsecuritygroupdomain, acSecurityGroupCmTypeRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.acSecurityGroupCmTypeRelService = acSecurityGroupCmTypeRelService;
        this.secGrpToCmTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToCmTypeRelationGridData();
        }
        this.cmTypeList = [];
        this.getCmTypeList().then(data => {
            this.gridListConfig = this.getListGridConfigs();
        });
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.continueModel = [];
        this.newRec = 0;
        var self = this;

        super.activate();

        $scope.$on('RECORD_CHANGED', function(event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToCmTypeRelationGridData();
            }
            self.relationDataEdited = false;
        });

        $scope.$on('SAVE_DATA', function(event, arg) {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadSecGrpToCmTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupCmTypeRelService.getSecGrpToCmTypeRelList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList ? data.securityGrpToCmTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToCmTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToCmTypeRelationGridData);
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":    this.userData.businessUnit,
            "denyCreate":      "T",
            "denyViewEdit":    "F",
            "allowCreate":     "F",
            "allowEdit":       "F",
            "allowView":       "F",
            "allowClose":      "F",
            "gsecToCmTypePk": 0
        };
        this.secGrpToCmTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToCmTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteSecurityGroupRelation() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "secGrpToCmTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToCmTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupCmTypeRelService.updateSecGrpToCmTypeRel(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToCmTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToCmTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList;
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToCmTypeRelationGridData);
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        this.saveSecGrpToCmTypeRel(data);
    }

    rowCancelChanges() {
        this.newRec = 0;
        this.loadSecGrpToCmTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.acSecurityGroupCmTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e, true);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToCmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToCmTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToCmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            getGridInstance(this.gridListContainer).repaint();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("cmType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("cmType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToCmTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToCmTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToCmTypePk = e.data.gsecToCmTypePk;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "cmType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.cmType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if (e.dataField == "allowCreate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if (e.dataField == "allowEdit") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if (e.dataField == "allowView") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data.allowClose = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'cmType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.cmTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'type',
                        "displayExpr": 'type'
                    };
                }
            });
        };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    updateDesc(row) {
        let obj = this.cmTypeList.find(item => item.type == row.cmType);
        row.cmTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToCmTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params = {
            "secGrpToCmTypeRelList": [],
            "securityGroup":          null,
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].cmType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.cmType && x.cmType == data[i].cmType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToCmTypeRel = angular.copy(data[i]);
                    secGrpToCmTypeRel.gsecToCmTypePk = this.oldRecord.gsecToCmTypePk ? this.oldRecord.gsecToCmTypePk : 0;
                    params.secGrpToCmTypeRelList.push(secGrpToCmTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CM_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToCmTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_CM_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupCmTypeRelService.updateSecGrpToCmTypeRel(params).then(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_CM_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToCmTypePk != 0) {
                            this.loadSecGrpToCmTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToCmTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    getCmTypeList() {
        let params = {
            "typeIdentifier": "CmType",
            "businessUnit":   this.userData.businessUnit
        };
        return this.acSecurityGroupCmTypeRelService.getActiveTypeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmTypeList = data.objectList;
                this.cmTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
            }
        });
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
}

export default acSecurityGroupCmTypeRelController;