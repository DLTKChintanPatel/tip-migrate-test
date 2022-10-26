// LINT_TAG A2D79AFE37B007BC2CB667D41E9F7AFA79F160417F6DF21A8300B26C198AC73A
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class dmDepartmentToApprovalRelationFormViewController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationFormViewService, dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('dmDepartmentToApprovalRelationFormView', dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmDepartmentToApprovalRelationFormViewService = dmDepartmentToApprovalRelationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.gridContainer = this.enums.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GENERIC_NAME;
        $scope.$on('DM_DEPARTMENT_RECORD_CHANGED', () => {
            if (!this.objectIsEmpty(this.domain.currentSelectedRecord) && this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber])) {
                this.loadData();
            } else {
                this.loadGridData();
            }
        });
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord) && this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber])) {
            this.loadData();
        } else {
            this.loadGridData();
        }
        this.myModule = "DM_DEPT_TO_APPROVAL";
        this.oldData = {};
    }

    loadData() {
        let params = {
            "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dmDepartmentToApprovalRelationFormViewService.getDmDeptToApprovalGroupRelationList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = data.relationList ? data.relationList : [];
                this.domain.currentSelectedRelation = {};
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.editorPrepared = false;
        this.gridListData = [];
        this.currentRelationGridResults = [];
        if (!this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber])) {
            this.gridListData = angular.copy(this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber]);
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
            "paginate": false
        });
        let index = this.gridListData.findIndex(row => row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup);
        this.domain.currentSelectedRelation = index > -1 ? this.gridListData[index] : this.gridListData[0];
        this.domain.currentSelectedRelation = this.domain.currentSelectedRelation ? this.domain.currentSelectedRelation : {};
        this.changeSelectedRow();
        this.gridConfig = this.getDmDeptToLoginRelGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        if (dataGrid) {
            dataGrid.selectRows(this.domain.currentSelectedRelation, false);
        }
    }

    getDmDeptToLoginRelGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.dmDepartmentToApprovalRelationFormViewService.getListGridColumns(this.vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.screenReadOnly,
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.gridListData.length > 0) {
                let lastSelectedRow = self.domain.currentSelectedRelation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.rowData = e.component.getSelectedRowsData(0)[0];
                    if (self.rowData) {
                        this.domain.currentSelectedRelation = self.rowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = (dataGrid.getDataSource()) ? dataGrid.getDataSource().sort() : null;

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRelationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRelationGridResults = items;
                            if (!self.firstLoad) {
                                self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let data = e.data;
                if (!this.domain.recordEdited) {
                    this.domain.currentSelectedRelation = data;
                }
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (row) => {
            if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(relation => {
                    if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                        this.oldData = angular.copy(relation);
                    }
                });
                row.cancel = false;
            }
        };
        gridConfig.onCellClick = (row) => {
            if (this.domain.currentSelectedRelation && row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.domain.currentSelectedRelation = row.data;
                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(relation => {
                    if (relation.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                        this.oldData = angular.copy(relation);
                    }
                });
                this.changeSelectedRow();
                row.cancel = false;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // if (e.dataField == "approvalGroup") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         e.row.data.approvalGroup = args.value;
            //         this.domain.recordEdited = true;
            //         this.refreshDataGrid();
            //     };
            // }
            if (e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.asmntOrder = args.value;
                    this.domain.recordEdited = true;
                    this.refreshDataGrid();
                };
            } else if (e.dataField == "approvals") {
                e.editorOptions.onValueChanged = (args) => {
                    let row = e.row;
                    if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                        this.timeout(() => {
                            e.row.data.approvals = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else if (row.data.businessUnit != this.userData.businessUnit) {
                        this.timeout(() => {
                            e.row.data.approvals = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else {
                        this.domain.currentSelectedRelation = row.data;
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(relation => {
                            if (relation.gdepartmentToAprovalsPk == row.data.gdepartmentToAprovalsPk) {
                                this.oldData = angular.copy(relation);
                            }
                        });
                        e.row.data.approvals = args.value ? 'T' : 'F';
                        this.domain.recordEdited = true;
                        this.refreshDataGrid();
                    }
                };
            } else if (e.dataField == "notification") {
                e.editorOptions.onValueChanged = (args) => {
                    let row = e.row;
                    if (row.data.approvalGroup != this.domain.currentSelectedRelation.approvalGroup && this.domain.recordEdited) {
                        this.timeout(() => {
                            e.row.data.notification = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else if (row.data.businessUnit != this.userData.businessUnit) {
                        this.timeout(() => {
                            e.row.data.notification = args.value ? 'F' : 'T';
                        }, 0);
                        return;
                    } else {
                        this.domain.currentSelectedRelation = row.data;
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(relation => {
                            if (relation.gdepartmentToAprovalsPk == row.data.gdepartmentToAprovalsPk) {
                                this.oldData = angular.copy(relation);
                            }
                        });
                        e.row.data.notification = args.value ? 'T' : 'F';
                        this.domain.recordEdited = true;
                        this.refreshDataGrid();
                    }
                };
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.domain.recordEdited = true;
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.approvalGroup,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    this.domain.recordEdited = true;
                                    this.refreshDataGrid();
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.refresh();
    }

    canInsert() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && this.domain.currentSelectedRelation && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return this.domain.recordEdited;
    }

    openInsertMultiple() {
        $log.info("openInsertMultiple");
        this.insertMultiple = true;
        openPersonApprovalGroupModal(this, this.myModule, false, this.insertMultiple);
    }

    approverFindFormGridClickOK(data) {
        if (this.insertMultiple) {
            this.insertMultiple = false;
            if (this.isValidForMultipleInsert(data)) {
                this.approvalGroupInsertMultiple(data);
            }
        } else {
            this.domain.currentSelectedRelation.approvalGroup = data[0].approver;
            this.domain.currentSelectedRelation.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
        }
    }

    openFindForm(rowIndex) {
        $log.info("openFindForm: ", rowIndex);
        if (!this.domain.recordEdited || this.domain.currentSelectedRelation == this.domain.currentRelationGridResults[rowIndex]) {
            this.insertMultiple = false;
            $log.info("insertMultiple: ", this.insertMultiple);
            openPersonApprovalGroupModal(this, this.myModule, false, this.insertMultiple);
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[rowIndex];
            this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach(row => {
                if (row.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                    this.oldData = angular.copy(row);
                }
            });
            this.changeSelectedRow();
        }
    }

    approvalGroupInsertMultiple(approvalGroupList) {
        approvalGroupList = approvalGroupList.map(row => {
            row.approvalGroup = row.approver;
            row.origBusinessUnit = row.businessUnit;
            row.deptNumber = this.domain.currentSelectedRecord.deptNumber;
            row.businessUnit = this.userData.businessUnit;
            row.approvals = 'T';
            row.notification = 'T';
            return row;
        });
        let params = {
            "relationList": approvalGroupList,
            "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
            "isNew":        true,
            "businessUnit": this.userData.businessUnit
        };
        this.dmDepartmentToApprovalRelationFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                this.checkForWarnings(data);
                if (data.relationList && data.relationList.length) {
                    this.domain.currentSelectedRelation = data.relationList[0];
                    data.relationList.forEach(relation => {
                        this.domain.currentRelationGridResults.push(relation);
                        this.gridListData.push(relation);
                    });
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = angular.copy(this.gridListData);
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.gridListData.slice(),
                    "paginate": false
                });
                this.clearDomainFlags();
                this.changeSelectedRow();
            }
        });
    }

    checkForWarnings(data) {
        if (data.duplicateRecord) {
            this.showWarningMessage('A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER');
            return false;
        }
        if (data.invalidRecord) {
            this.showWarningMessage('PLEASE_ENTER_A_VALID_PERSON_OR_APPROVAL_GROUP_BEFORE_CONTINUING');
            return false;
        }
        return true;
    }

    createNewRelation() {
        let newRecord = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "approvals":        'T',
            "notification":     'T',
        };
        this.gridListData.push(newRecord);
        this.domain.currentRelationGridResults.push(newRecord);
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
            "paginate": false
        });
        this.domain.currentSelectedRelation = newRecord;
        this.changeSelectedRow();
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.refreshDataGrid();
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "gdepartmentToAprovalsPk": this.domain.currentSelectedRelation.gdepartmentToAprovalsPk,
            "businessUnit":            this.userData.businessUnit
        };
        let gdepartmentToAprovalsPk = this.domain.currentSelectedRelation.gdepartmentToAprovalsPk;
        this.dmDepartmentToApprovalRelationFormViewService.deleteGDeptToApprovalRecord(params).then(data => {
            if (!data.success && data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentRelationGridResults = this.domain.currentRelationGridResults.filter(row => row.gdepartmentToAprovalsPk != gdepartmentToAprovalsPk);
                this.gridListData = this.gridListData.filter(row => row.gdepartmentToAprovalsPk != gdepartmentToAprovalsPk);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber] = angular.copy(this.gridListData);
                this.cancelChanges();
            }
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (
                (this.objectIsEmpty(this.domain.currentSelectedRelation) ||
                    this.domain.currentSelectedRelation.businessUnit != this.userData.businessUnit
                )
            );
    }

    cancelChanges() {
        if (this.domain.newRecord) {
            this.domain.currentSelectedRelation = {};
        } else {
            this.domain.currentSelectedRelation = angular.copy(this.oldData);
        }
        this.editorPrepared = false;
        this.clearDomainFlags();
        this.loadGridData();
    }

    saveChanges() {
        let params = {
            "relationList": [ this.domain.currentSelectedRelation ],
            "deptNumber":   this.domain.currentSelectedRecord.deptNumber,
            "isNew":        this.domain.newRecord ? true : false,
            "businessUnit": this.userData.businessUnit
        };

        this.dmDepartmentToApprovalRelationFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                if (this.checkForWarnings(data) && data.relationList && data.relationList.length) {
                    this.domain.currentSelectedRelation = data.relationList[0];
                    this.domain.currentRelationGridResults.forEach((row, i) => {
                        if (row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup) {
                            this.domain.currentRelationGridResults[i] = this.domain.currentSelectedRelation;
                        }
                    });
                    this.gridListData.forEach((row, i) => {
                        if (row.approvalGroup == this.domain.currentSelectedRelation.approvalGroup) {
                            this.gridListData[i] = this.domain.currentSelectedRelation;
                        }
                    });

                    if (params.isNew == true) {
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].push(angular.copy(data.relationList[0]));
                    } else {
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber].forEach((row, i) => {
                            if (row.gdepartmentToAprovalsPk == this.domain.currentSelectedRelation.gdepartmentToAprovalsPk) {
                                this.domain.originalRelationData[this.domain.currentSelectedRecord.deptNumber][i] = angular.copy(data.relationList[0]);
                            }
                        });
                    }
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.gridListData.slice(),
                        "paginate": false
                    });
                    this.clearDomainFlags();
                    this.changeSelectedRow();
                }
            }
        });
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }
        let exist = relationList.some(item => this.gridListData.some(item2 => item2.approvalGroup == item.approver));
        if (exist) {
            let warningMessage = this.vari[0].A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }
}

export default dmDepartmentToApprovalRelationFormViewController;
