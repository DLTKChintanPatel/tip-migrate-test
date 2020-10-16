// LINT_TAG 535361ABA57E16E7D48A7AE5A1DC34C4CD80023BC03F6B0F1623FC0B654D6038
'use strict';

import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupApqTypeRelController extends acSecurityGroupController {
    constructor(acSecurityGroupApqTypeRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupApqTypeRel', dataService, acsecuritygroupdomain, acSecurityGroupApqTypeRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.acSecurityGroupApqTypeRelService = acSecurityGroupApqTypeRelService;
        this.secGrpToApqTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToApqTypeRelationGridData();
        }
        this.apqTypeList = [];
        this.getApqTypeList().then(data => {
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
                self.loadSecGrpToApqTypeRelationGridData();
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

    loadSecGrpToApqTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupApqTypeRelService.getSecGrpToApqTypeRelList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList ? data.securityGrpToApqTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToApqTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToApqTypeRelationGridData);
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
            "gsecToApqTypePk": 0
        };
        this.secGrpToApqTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToApqTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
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
            "secGrpToApqTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToApqTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupApqTypeRelService.updateSecGrpToApqTypeRel(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApqTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToApqTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList;
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToApqTypeRelationGridData);
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        this.saveSecGrpToApqTypeRel(data);
    }

    rowCancelChanges() {
        this.loadSecGrpToApqTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.acSecurityGroupApqTypeRelService.getListGridColumns(this.vari[0], this.userData);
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
                self.selectedRelation = self.secGrpToApqTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToApqTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToApqTypeRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("apqType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("apqType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToApqTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToApqTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToApqTypePk = e.data.gsecToApqTypePk;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "apqType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.apqType = args.value;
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
                    $log.info( 'onValueChanged', args );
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
                if (col.dataField === 'apqType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.apqTypeList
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
        let obj = this.apqTypeList.find(item => item.type == row.apqType);
        row.apqTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToApqTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params = {
            "secGrpToApqTypeRelList": [],
            "securityGroup":          null,
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].apqType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.apqType && x.apqType == data[i].apqType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToApqTypeRel = angular.copy(data[i]);
                    secGrpToApqTypeRel.gsecToApqTypePk = this.oldRecord.gsecToApqTypePk ? this.oldRecord.gsecToApqTypePk : 0;
                    params.secGrpToApqTypeRelList.push(secGrpToApqTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_APQ_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToApqTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_APQ_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupApqTypeRelService.updateSecGrpToApqTypeRel(params).then(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_APQ_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToApqTypePk != 0) {
                            this.loadSecGrpToApqTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToApqTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    getApqTypeList() {
        let params = {
            "typeIdentifier": "ApqType",
            "businessUnit":   this.userData.businessUnit
        };
        return this.acSecurityGroupApqTypeRelService.getActiveTypeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqTypeList = data.objectList;
                this.apqTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
            }
        });
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
}

export default acSecurityGroupApqTypeRelController;