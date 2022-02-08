// LINT_TAG 9474DE426DB56DA93139878BA6B2AA8359AE9EB6BC40F4397FD0E47E2FD34394

'use strict';

import $log from 'hlog';
import ApprovalGroupController from './../../approvalGroup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class SfeLoginIdRelationController extends ApprovalGroupController {
    constructor(sfeLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('sfeLoginIdRelation', dataService, approvalgroupdomain, sfeLoginIdRelationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.$compile = $compile;
        this.sfeLoginIdRelationService = sfeLoginIdRelationService;
        this.appliesToModule = "SFE";
        this.sfeLoginIdRelationGridData = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        if (this.domain.currentSelectedRecord) {
            this.loadSfeLoginIdRelationGridData();
        }
        this.getLoginIdInfoList();
        this.relationDataEdited = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.selectedRelationIndex = 0;
        let self = this;

        $scope.$on('RECORD_CHANGED', function() {
            if (self.domain.currentSelectedRecord) {
                self.gridDataCopyBeforeInserting = null;
                self.loadSfeLoginIdRelationGridData();
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function(event) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.messageDialogBoxService.show(self.getVariMessage("SAVE_DATA_WARNING"), self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadSfeLoginIdRelationGridData() {
        if (!this.gridDataCopyBeforeInserting) {
            let params = {
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "queryLbu":      this.domain.usingChildren
            };
            this.sfeLoginIdRelationService.getApprovalLoginIdRelation(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.relations) {
                        this.sfeLoginIdRelationGridData = this.getLoginIdRelationByModule(data.relations, this.appliesToModule);
                    } else {
                        this.sfeLoginIdRelationGridData = [];
                    }
                    this.gridDataCopyBeforeInserting = angular.copy(this.sfeLoginIdRelationGridData);
                    if (getGridInstance(this.gridListContainer)) {
                        getGridInstance(this.gridListContainer).refresh();
                    }
                }
            });
        } else {
            this.sfeLoginIdRelationGridData = angular.copy(this.gridDataCopyBeforeInserting);
        }
    }

    initDefaultRow() {
        let params = {
            "approvalGroup":           this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":            this.userData.businessUnit,
            "loginid":                 "",
            "firstName":               "",
            "lastName":                "",
            "appliesToModule":         this.appliesToModule,
            "useAsPrimary":            this.sfeLoginIdRelationGridData.length > 0 ? "F" : "T",
            "useAsEscalation":         this.sfeLoginIdRelationGridData.length > 0 ? "F" : "T",
            "appliesToApprovals":      "T",
            "gapprGroupsToLoginRelPk": 0,
        };
        return params;
    }

    addRelation() {
        this.relationDataEdited = true;
        let params = this.initDefaultRow();
        this.sfeLoginIdRelationGridData.push(params);
        this.selectedRelationIndex = this.sfeLoginIdRelationGridData.length - 1;
        this.selectedRelation = this.sfeLoginIdRelationGridData[this.selectedRelationIndex];
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteRelationWarning() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "approvalGroup":   this.selectedRelation.approvalGroup,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule,
            "loginid":         this.selectedRelation.loginid
        };
        this.sfeLoginIdRelationService.removeApprovalLoginIdRelation(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.sfeLoginIdRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.sfeLoginIdRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.sfeLoginIdRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.selectedRelation = this.sfeLoginIdRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.gridDataCopyBeforeInserting = angular.copy(this.sfeLoginIdRelationGridData);
            }
        });
    }

    openLoginIdFindForm(index) {
        if (index != this.selectedRelationIndex) {
            return;
        }
        let datagrid = getGridInstance(this.gridListContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (!this.relationDataEdited) {
            this.gridDataCopyBeforeInserting = angular.copy(this.sfeLoginIdRelationGridData);
        }
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    openLoginIdFindFormToInsertMultiple() {
        this.multiSelectFindForm = true;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, true);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.multiSelectFindForm) {
            // For multiple
            if (data && data.length > 0) {
                let newRows = data.map(row => {
                    let params = this.initDefaultRow();
                    params.loginid = row.loginId;
                    params.firstName = row.firstName;
                    params.lastName = row.lastName;
                    return params;
                });
                this.saveSfeLoginIdRel(newRows);
            }
        } else {
            // For Single
            if (data && data[0]) {
                this.gridKey.loginid = data[0].loginId;
                this.gridKey.firstName = data[0].firstName;
                this.gridKey.lastName = data[0].lastName;
                this.gridKey.businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
            }
        }
    }

    saveRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSfeLoginIdRel(data);
        }
    }

    rowCancelChanges() {
        this.loadSfeLoginIdRelationGridData();
        this.relationDataEdited = false;
    }

    drilldownLoginId(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginid, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    viewInfoDrilldown(value, caption, type) {
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    getListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sfeLoginIdRelationService.getListGridColumns(self.vari[0], self.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        let onContentReadySuper = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            onContentReadySuper(e);
            $log.info('onContentReady', e);
            self.sfeLoginIdRelationGridDataResult = e.component.getVisibleRows().map(row => row.data);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.selectedRelationIndex <= 0) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.sfeLoginIdRelationGridDataResult[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (!self.relationDataEdited) {
                self.selectedRelation = e.selectedRowsData[0];
                self.selectedRelationIndex = self.sfeLoginIdRelationGridDataResult.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.sfeLoginIdRelationGridDataResult.indexOf(e.data);
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.sfeLoginIdRelationGridDataResult.indexOf(e.data);
            if (!this.domain.screenIsViewOnly) {
                if (index != self.selectedRelationIndex) {
                    if (e.column.dataField == 'useAsPrimary' || e.column.dataField == 'useAsEscalation' || e.column.dataField == 'appliesToApprovals') {
                        e.cancel = true;
                    }
                    if (self.relationDataEdited == true) {
                        e.cancel = true;
                    }
                } else if (index == self.selectedRelationIndex) {
                    self.oldRecord.gapprGroupsToLoginRelPk = e.data.gapprGroupsToLoginRelPk;
                }
            } else {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function(index, col) {
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})">
                            </i><i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.domain.screenIsViewOnly" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div class="col-sm-8">')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    let loginId = e.value ? e.value.toLowerCase() : '';
                                    options.setValue(loginId);
                                    let loginInfo = self.loginIdLookUp.find(item => {
                                        if (item.loginId === loginId) {
                                            return item;
                                        }
                                    });
                                    if (loginInfo) {
                                        options.data.firstName = loginInfo.firstName;
                                        options.data.lastName = loginInfo.lastName;
                                    } else {
                                        options.data.firstName = '';
                                        options.data.lastName = '';
                                    }
                                    self.dataModified(true);
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<div class="col-sm-4"><i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i></div>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow" && e.dataField == "useAsPrimary") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.useAsPrimary = args.value == true ? 'T' : 'F';
                    self.dataModified(true);
                };
            }
            if (e.parentType === "dataRow" && e.dataField == "useAsEscalation") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.useAsEscalation = args.value == true ? 'T' : 'F';
                    self.dataModified(true);
                };
            }
            if (e.parentType === "dataRow" && e.dataField == "appliesToApprovals") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.appliesToApprovals = args.value == true ? 'T' : 'F';
                    self.dataModified(true);
                };
            }
        };
        return gridConfig;
    }

    dataModified(edited) {
        this.relationDataEdited = edited;
    }

    saveSfeLoginIdRel(data) {
        let params = {
            "relations":       [],
            "approvalGroup":   this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule
        };
        this.warningMessage = null;
        for (let i = 0; i < data.length; i++) {
            if (data[i].loginid) {
                let exists = this.gridDataCopyBeforeInserting.some(x => x.loginid && x.loginid == data[i].loginid && x.gapprGroupsToLoginRelPk != data[i].gapprGroupsToLoginRelPk);
                if (!exists) {
                    let sfeLoginIdRel = angular.copy(data[i]);
                    params.relations.push(sfeLoginIdRel);
                } else {
                    this.warningMessage = this.getVariMessage("DUPLICATE_LOGIN_ID_REL_EXIST");
                    break;
                }
            } else {
                this.warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                break;
            }
        }
        if (!this.warningMessage) {
            this.sfeLoginIdRelationService.updateApprovalLoginIdRelation(params).then(data => {
                if (data.message) {
                    if (data.message == "LOGIN_ID_NOT_CONFIGURED") {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.warningMessage = this.warningMessage.replace("%1%", this.appliesToModule);
                        data.invalidLoginIds.forEach(x => {
                            this.warningMessage = this.warningMessage.concat("\n" + x);
                        });
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.multiSelectFindForm = false;
                    this.relationDataEdited = false;
                    this.sfeLoginIdRelationGridData = this.getLoginIdRelationByModule(data.relations, this.appliesToModule);
                    this.gridDataCopyBeforeInserting = angular.copy(this.sfeLoginIdRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        } else {
            if (this.multiSelectFindForm) {
                this.relationDataEdited = false;
                this.multiSelectFindForm = false;
            }
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isDeleteButtonDisabled() {
        let datagrid = getGridInstance(this.gridListContainer);
        let keys = datagrid ? datagrid.getSelectedRowKeys() : [];
        return this.objectIsEmpty(this.domain.currentSelectedRecord) ||
            this.relationDataEdited == true  ||
            this.domain.screenIsViewOnly ||
            this.disableDeleteButton ||
            !this.sfeLoginIdRelationGridData ||
            this.sfeLoginIdRelationGridData.length == 0 ||
            keys.length == 0;
    }

    getLoginIdInfoList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.sfeLoginIdRelationService.getLoginIdList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loginIdLookUp = data.loginIdList;
            }
        });
    }
}

export default SfeLoginIdRelationController;
