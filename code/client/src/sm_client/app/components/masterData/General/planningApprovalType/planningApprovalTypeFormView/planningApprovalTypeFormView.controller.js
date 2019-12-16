// LINT_TAG 9EBF12946CA46BDC4C2AF8C916B32B8744C22840FD3A50F31645C8B77D6A859
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from './../planningApprovalType.controller';
import GridController from '../../../../grid/grid.controller';
//import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';

import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
class PlanningApprovalTypeFormViewController extends PlanningApprovalTypeController {
    constructor(dataService, $state, $q, $scope, planningApprovalTypeDomain, planningApprovalTypeService, $timeout, messageDialogBoxService, planningApprovalTypeFormViewService, $compile, $stateParams) {
        super( 'planningApprovalTypeFormView', planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);

        //Default params
        this.$compile = $compile;
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = planningApprovalTypeDomain;
        this.planningApprovalTypeFormViewService = planningApprovalTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;

        let accsessTypeObj = this.userData.menuAccessMap["MDfrmPlanningApprovalType953"];
        this.accessType = accsessTypeObj ? accsessTypeObj.accessType : "N";

        this.readOnly = this.accessType != 'E';

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        this.record = {
            "planningApprovalType": '',
            "planningApprovalDesc": '',
            "businessUnit":         '',
            "appliesToDmViewer":    false
        };

        this.disabledState = {
            "approvalType": true,
            "approvalDesc": true,
            "businessUnit": true,
            "revisedBy":    true,
            "dateRevised":  true
        };

        //BROWSE MODE
        if (this.domain.formMode != this.enums.FROM_MODE_NEW) {
            this.setFormBrowseMode();
        }
        $scope.$on('APPROVAL_TYPE_RECORD_CHANGED', function (event, arg) {
            self.setFormBrowseMode();
        });

        //EDIT MODE/NEW MODE
        $scope.$on('APPROVAL_TYPE_ACCEPT', function (event, arg) {
            self.saveChanges();
        });
        $scope.$on('APPROVAL_TYPE_CANCEL', function (event, arg) {
            self.cancelEditChanges();
        });

        //NEW MODE
        if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            self.setFormNewMode();
        }
        $scope.$on('APPROVAL_TYPE_ADD', function (event, arg) {
            self.setFormNewMode();
        });

        //DELETE MODE
        $scope.$on('APPROVAL_TYPE_DELETED', function (event, arg) {
            self.setFormBrowseMode();
        });

        this.setupApprovalGrid();
    }

    valueChanged() {
        if (this.domain.formMode == this.enums.FROM_MODE_BROWSE) {
            this.setFormEditMode();
        } else if (this.domain.formMode == this.enums.FROM_MODE_EDIT) {
            //Not doing anyting

        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            //Not doing anyting
        }
    }

    setFormBrowseMode() {
        let record = this.domain.currentSelectedRecord;

        if (record == null) record = {};
        //TODO
        record.appliesToDmViewer =
            record.appliesToDmViewer == 'T' ? true : false;

        //Set enable/disable state
        this.disabledState.approvalType = true;
        this.disabledState.approvalDesc = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.revisedBy = true,
        this.disabledState.dateModified = true,
        this.disabledState.businessUnit = true;
        this.timeout(() => {
            this.record = angular.copy(record);
            this.domain.setBrowseModeBtnState();
            this.resetBtnState(false);
            this.loadApprovalsList();
        }, 0);

        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
        this.formMode = this.enums.FROM_MODE_BROWSE;
    }

    setFormEditMode() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_EDIT;
        //@TODO: Disable Tabs
    }

    setFormNewMode() {
        //Set enable/disable state
        this.disabledState.approvalType = false;
        this.disabledState.approvalDesc = false;
        this.disabledState.businessUnit = true;
        this.disabledState.revisedBy = true,
        this.disabledState.dateModified = true,

        this.timeout(() => {
            this.record = {
                "planningApprovalType": '',
                "planningApprovalDesc": '',
                "rStatus":              'A',
                "businessUnit":         this.userData.businessUnit
            };

            //Disable/Clear the grid.
            this.resetBtnState(true);
            this.resetApprovalsDomain(true);
        }, 0);
    }

    cancelEditChanges() {
        this.setFormBrowseMode();
    }

    saveChanges() {
        let saveParam = {
            "approvalType": this.record,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.formMode == this.enums.FROM_MODE_NEW
        };

        if (this.domain.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateEditedRecord()) {
            return;
        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW
            && !this.validateNewRecord()) {
            return;
        }

        this.planningApprovalTypeFormViewService.saveUpdatePlanningApprovalType(saveParam)
            .then(data => {
                if (data.message == 'DUPLICATE_RECORD') {
                    let warningMessage = this.vari[0].DUPLICATE_RECORD_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.focusPlanningApprovalType();
                        });
                } else if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.focusPlanningApprovalType();
                        });
                } else {
                    if (data.gplanningApprovalType) {
                        data.gplanningApprovalType.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(data.gplanningApprovalType.dateModified);
                    }
                    if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
                        this.domain.recordInserted(data.gplanningApprovalType);
                    } else {
                        this.domain.recordUpdated(data.gplanningApprovalType);
                    }
                    //Browse State
                    this.domain.formMode == this.enums.FROM_MODE_BROWSE;
                    this.domain.setBrowseModeBtnState();
                    this.setFormBrowseMode();
                }
            });
    }

    validateEditedRecord() {
        return true;
    }

    validateNewRecord() {
        if (!this.record.planningApprovalType) {
            let warningMessage = this.vari[0].ENTER_VALID_APPROVAL_TYPE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.focusPlanningApprovalType();
                });

            return false;
        }
        return true;
    }

    focusPlanningApprovalType() {
        $('#planningApprovalType').focus();
    }

    /*Start Approval Grid*/
    setupApprovalGrid() {
        this.gridListContainer = this.enums.APPROVAL_GROUP_RELATION_GRID_CONTAINER;
        this.gridParameters = {
            "containerName":            this.gridListContainer,
            "stateGenericName":         this.enums.APPROVAL_GROUP_RELATION_GRID_GENERIC_NAME,
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[this.gridListContainer]
        };
        this.gridParameters.gridConfig = this.getListGridConfig(this);
        this.resetApprovalsDomain(false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.planningApprovalTypeFormViewService.getGridColumns(this.vari[0]);
        //Add custom Columns
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            //TODO change datafields accordingly
            $.each(columns, (index, col) => {
                if (col.dataField === 'approvalGroup') {
                    // col.cellTemplate = (container, options) => {
                    //     if (options.data.approvalGroup) {
                    //         container.append(`${options.data.approvalGroup} `);
                    //     } else {
                    //         container.append(`${""} `);
                    //     }
                    //     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openFindForm(${options.rowIndex})"></i>`)(self.scope));
                    // };
                    col.editCellTemplate = (container, options) => {
                        $('<div>')
                            .appendTo(container)
                            .dxTextBox({
                                "value":     self.customEditField.approvalGroup,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    self.customEditField.approvalGroup = e.value.toUpperCase();
                                    self.gridValueChanged('approvalGroup', self.customEditField.approvalGroup);
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                       style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click = "vm.openFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        container.append(self.$compile(template)(self.scope));
                    };
                    // col.editCellTemplate = (container, options) => {
                    //     let templtet = `<div class="row"><div class="col-sm-10"><input type="text" id="approvalGroup" class="form-control"`;
                    //     templtet += `class="form-control input-sm" ng-change="vm.gridValueChanged()" capitalize="true"`;
                    //     templtet += `ng-model="vm.customEditField.approvalGroup"/>`;
                    //     templtet += `</div><div class="col-sm-2" text-center">`;
                    //     templtet += `<i class="fa fa-ellipsis-v text-center cell-findform" ng-click="vm.openFindForm(${options.rowIndex})">`;
                    //     templtet += `</i></div>`;
                    //     container.append(self.$compile(templtet)(self.scope));
                    // };
                }
            });
        };

        //***Editing Start
        gridConfig['editing'] = {
            "mode": 'cell',
        };

        // //TODO
        // gridConfig.onInitNewRow = (e) => {
        //     //Default values
        //     e.data.approvals = true;
        //     e.data.notification = true;
        // };

        // gridConfig.onRowInserting = (e) => {
        //     e.cancel = self.saveAprovalRecord(e.data)
        //         .done(() => {
        //             this.formMode = this.enums.FROM_MODE_BROWSE;
        //         });
        // };

        // gridConfig.onRowUpdating = (e) => {
        //     e.cancel = self.saveAprovalRecord(e.data);
        // };

        gridConfig.onRowInserted = (e) => {
            //self.saveAprovalRecord(e.data);
        };

        gridConfig.onRowRemoved = (e) => {
            self.delete(e.data);
        };

        //**Editing End */

        //For Accept/Cancel Button enable***
        gridConfig.onEditorPreparing = (e) => {
            // if (e.dataField == "approvalGroup") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.approvalGroup = args.value;
            //         self.gridValueChanged('approvalGroup', args.value);
            //     };
            //     e.editorOptions.onKeyDown = function (args) {
            //         self.gridKeyDown('approvalGroup', args);
            //     };
            // }
            if (e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    // e.row.data.asmntOrder = args.value;
                    self.gridValueChanged('asmntOrder', args.value);
                };
                e.editorOptions.onKeyDown = function (args) {
                    self.gridKeyDown('asmntOrder', args);
                };
            }
            if (e.dataField == "approvals") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    // e.row.data.approvals = args.value;
                    self.gridValueChanged('approvals', args.value);
                };
            }
            if (e.dataField == "notification") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    // e.row.data.notification = args.value;
                    self.gridValueChanged('notification', args.value);
                };
            }
        };
        //***End */

        gridConfig.onEditingStart = (e) => {
            if (self.isReadOnly()) {
                e.cancel = true;
                return;
            }

            //Do not select/edit another row if there is already a row editing
            if (self.formMode == self.enums.FROM_MODE_EDIT ||
                self.formMode == self.enums.FROM_MODE_NEW) {
                if (e.data != this.currentSelectedRecord) {
                    e.cancel = true;
                    return;
                }
            }

            self.customEditField.approvalGroup = e.data.approvalGroup;
        };

        //Selection Handle/Double click editing***
        gridConfig.onSelectionChanged = (e) => {
            //Do not select/edit another row if there is already a row editing
            if (self.formMode == self.enums.FROM_MODE_EDIT ||
                self.formMode == self.enums.FROM_MODE_NEW) {
                var selectedRows = e.selectedRowKeys;
                if (selectedRows[0] != this.currentSelectedRecord) {
                    e.component.deselectRows(selectedRows);
                }
                e.component.selectRows([ this.currentSelectedRecord ], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.rowType !== "data") {
                return;
            }

            //On double click enable, editing, check if its eligible to edit
            if (self.isReadOnly()) {
                return;
            }

            //Do not select/edit another row if there is already a row editing
            if (self.formMode == self.enums.FROM_MODE_EDIT ||
                self.formMode == self.enums.FROM_MODE_NEW) {
                if (e.data != this.currentSelectedRecord) {
                    e.component.selectRows([ this.currentSelectedRecord ], false);
                    return;
                }
            }

            //Focus current row
            self.currentRecordIndex = e.rowIndex;
            e.component.selectRows([ e.data ], false);
            self.setApprovalsBrowseModeBtnState();

            // if (gridDoubleClick(e)) {
            //     self.customEditField.approvalGroup = e.data.approvalGroup;
            //     self.oldDataForCancel = angular.copy(e.data);
            //     e.component.editRow(e.rowIndex);
            // }
        };
        //**End */

        //Setup the data items
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            //On Editing mode, disable the filter/sort/grouping
            $log.info('onContentReady', e);
            let grid = getGridInstance(self.gridParameters.containerName);
            let visibleItems = grid.getDataSource().items();
            self.visibleItems = visibleItems;
        };
        return gridConfig;
    }

    gridConfigCommonProperties(gridConfig, self) {
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.stateStoring = initGridStateStoring(self,
            self.gridParameters.containerName,
            self.gridParameters.stateGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self,
                self.gridParameters.containerName,
                self.gridParameters.stateGenericName,
                self.gridConfigList,
                self.vari[0]);
        };
    }

    /*CRUD Events */

    deleteRecord() {
        let datagrid = getGridInstance(this.gridParameters.containerName);
        datagrid.deleteRow(this.currentRecordIndex);
    }

    delete() {
        let record = angular.copy(this.visibleItems[this.currentRecordIndex]);
        record.dateModified = this.dateToFrmtDateDetailedWithoutAmPm(record.dateModified);
        this.planningApprovalTypeFormViewService
            .deleteApprovalGroup(record).then(response => {
                if (response.message && response.message != 'RECORD_DELETED') {
                    let warningMessage = response.message;
                    this.messageDialogBoxService.show(warningMessage,
                        this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentRecordIndex = -1;
                    this.resetBtnState();
                    this.setApprovalsBrowseModeBtnState();
                }
            });
    }

    newRecord() {
        if (this.formMode == this.enums.FROM_MODE_BROWSE) {
            this.formMode = this.enums.FROM_MODE_NEW;
            this.customEditField.approvalGroup = '';
            this.currentSelectedRecord = {
                "approvalGroup":        '',
                "asmntOrder":           1,
                "planningApprovalType": this.record.planningApprovalType,
                "businessUnit":         this.userData.businessUnit,
                "origBusinessUnit":     this.userData.businessUnit,
                "approvals":            true,
                "notification":         true
            };
            this.gridData.push(this.currentSelectedRecord);
            this.timeout(() => {
                let datagrid = getGridInstance(this.gridParameters.containerName);
                this.currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
                this.setApprovalsEditModeBtnState();
                datagrid.selectRows([ this.currentSelectedRecord ], false);
                datagrid.focus(datagrid.getCellElement(this.currentRecordIndex, 'approvalGroup'));
                datagrid.editCell(datagrid.getCellElement(this.currentRecordIndex, 'approvalGroup'));
            }, 100);
        }
        //datagrid.addRow();
    }

    cancelChange() {
        let datagrid = getGridInstance(this.gridParameters.containerName);
        datagrid.cancelEditData();

        if (this.formMode == this.enums.FROM_MODE_EDIT) {
            this.currentSelectedRecord.approvalGroup
                = this.oldDataForCancel.approvalGroup;
            this.currentSelectedRecord.asmntOrder
                = this.oldDataForCancel.asmntOrder;
            this.currentSelectedRecord.approvals
                = this.oldDataForCancel.approvals;
            this.currentSelectedRecord.notification
                = this.oldDataForCancel.notification;
        } else {
            this.gridData.splice(this.gridData.length - 1, 1);
        }

        this.formMode = this.enums.FROM_MODE_BROWSE;

        this.timeout(() => {
            this.setApprovalsBrowseModeBtnState();
        }, 0);
    }

    acceptChange() {
        let datagrid = getGridInstance(this.gridParameters.containerName);
        let that = this;
        this.currentSelectedRecord.approvalGroup
            = this.customEditField.approvalGroup;
        datagrid.saveEditData().done((e) => {
            //We need to additionaly handle update here,
            //because onRowUpdating will not fire bacase of custom edit template
            if (that.formMode == that.enums.FROM_MODE_EDIT || that.formMode == that.enums.FROM_MODE_NEW) {
                that.saveAprovalRecord()
                    .done(() => {
                        this.formMode = that.enums.FROM_MODE_BROWSE;
                    })
                    .fail(() => {
                        datagrid.focus(datagrid.getCellElement(this.currentRecordIndex, 'approvalGroup'));
                        datagrid.editCell(datagrid.getCellElement(this.currentRecordIndex, 'approvalGroup'));
                    });
            }
        });
    }

    saveAprovalRecord(data, e) {
        var d = $.Deferred();

        if (!this.customEditField.approvalGroup) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.focusGridApprovalGroupField();
                    this.formMode = this.enums.FROM_MODE_BROWSE;
                });
            return d.promise();
        }

        let saveParam = {
            "businessUnit":            this.userData.businessUnit,
            "planApprTypeApprGrpList": []
        };

        saveParam.planApprTypeApprGrpList = [ this.visibleItems[this.currentRecordIndex] ];

        if (this.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateApprovalEditedRecord()) {
            return;
        } else if (this.formMode == this.enums.FROM_MODE_NEW
            && !this.validateApprovalNewRecord()) {
            return;
        }

        this.planningApprovalTypeFormViewService.saveUpdateApprovalGroup(saveParam)
            .then(data2 => {
                if (data2.message) {
                    let warningMessage = data2.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            this.focusGridApprovalGroupField();
                            d.reject(warningMessage);
                        });
                } else {
                    //this.curr.0
                    this.setApprovalsBrowseModeBtnState();
                    this.domain.currentSelectedRecord.whoModified = data2.approvalType.whoModified;
                    this.domain.currentSelectedRecord.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(data2.approvalType.dateModified);
                    this.scope.$broadcast('APPROVAL_TYPE_RECORD_CHANGED');
                    d.resolve();
                }
            });

        return d.promise();
    }

    loadApprovalsList() {
        let params = {
            "planningApprovalType": this.record.planningApprovalType,
            "businessUnit":         this.userData.businessUnit,
        };

        this.planningApprovalTypeFormViewService.getApprovalGroupRelationList(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.focusGridApprovalGroupField();
                        });
                } else {
                    this.gridData = [];
                    this.currentRecordIndex = -1;
                    this.currentSelectedRecord = null;

                    if (data.gplanApprTypeApprGrpList != null) {
                        this.gridData = data.gplanApprTypeApprGrpList;

                        this.currentRecordIndex = -1;
                        this.currentSelectedRecord = {};
                    }
                }
            });
    }

    validateApprovalEditedRecord() {
        if (!this.record.planningApprovalType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.focusGridApprovalGroupField();
                });

            return false;
        }
        return true;
    }

    validateApprovalNewRecord() {
        if (!this.record.planningApprovalType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.focusGridApprovalGroupField();
                });
            return false;
        }
        return true;
    }

    resetApprovalsDomain(isInNewMode) {
        this.gridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.visibleItems = [];
        this.customEditField = {};
    }

    resetBtnState(isInNewMode) {
        if (isInNewMode) {
            this.disableBtn = {
                "New":    true,
                "Delete": true,
                "Accept": true,
                "Cancel": true
            };
        } else {
            this.disableBtn = {
                "New":    this.isReadOnly() || !this.record.planningApprovalType,
                "Delete": true,
                "Accept": true,
                "Cancel": true
            };
        }
    }

    isReadOnly(data) {
        if (data && data.businessUnit != this.userData.businessUnit) {
            return true;
        }
        return this.readOnly;
    }
    /* Button States*/
    setApprovalsBrowseModeBtnState() {
        this.formMode == this.enums.FROM_MODE_BROWSE;

        let index = this.currentRecordIndex;

        if (this.visibleItems.length > 1) {
            this.disableBtn = {
                "New": this.isReadOnly(),

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || this.isReadOnly(this.currentSelectedRecord),

                "Accept": true,
                "Cancel": true
            };
        } else {
            this.disableBtn = {
                "New": this.isReadOnly(),

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || this.isReadOnly(this.currentSelectedRecord),
                "Accept": true,
                "Cancel": true
            };
        }
    }

    setApprovalsEditModeBtnState() {
        this.disableBtn = {
            "New":    true,
            "Delete": true,
            "Accept": false,
            "Cancel": false
        };
    }

    /*Utils */
    selectRow(row) {
        this.currentSelectedRecord = row;
        this.currentRecordIndex = this.visibleItems.indexOf(row);
        let dataGrid = getGridInstance(this.gridParameters.containerName);
        dataGrid.selectRows([ row ], false);
        this.setApprovalsBrowseModeBtnState();
        this.formMode = this.enums.FROM_MODE_BROWSE;
    }

    gridValueChanged(field, value) {
        if (this.formMode == this.enums.FROM_MODE_BROWSE) {
            this.formMode = this.enums.FROM_MODE_EDIT;
            this.oldDataForCancel = angular.copy(this.currentSelectedRecord);
        }
        if (this.currentSelectedRecord) {
            this.currentSelectedRecord[field] = value;
        }
        this.timeout(() => {
            this.setApprovalsEditModeBtnState();
        }, 0);
    }

    gridKeyDown(field, value) {
        if (this.formMode == this.enums.FROM_MODE_BROWSE)
            this.formMode = this.enums.FROM_MODE_EDIT;
        this.timeout(() => {
            this.setApprovalsEditModeBtnState();
        }, 0);
    }

    openFindForm(index) {
        this.openFindFormIndex = index;
        openPersonApprovalGroupModal(this, "PLANNING_APPROVAL_TYPE", true, false);
    }

    approvalGroupClickOk(data) {
        if (data) {
            let dxdatagrid = getGridInstance(this.gridParameters.containerName);
<<<<<<< HEAD
            // dxdatagrid.saveEditData(() => {
            this.currentSelectedRecord = dxdatagrid.getKeyByRowIndex(this.openFindFormIndex);
            this.currentRecordIndex = this.openFindFormIndex;
            this.currentSelectedRecord.approvalGroup = data;
            this.customEditField.approvalGroup = data;
            dxdatagrid.cellValue(this.currentRecordIndex, 'approvalGroup', data);
            if (this.formMode == this.enums.FROM_MODE_BROWSE) {
                this.formMode = this.enums.FROM_MODE_EDIT;
            }
            this.timeout(() => {
                this.setApprovalsEditModeBtnState();
            }, 0);
            // });
=======
            dxdatagrid.saveEditData().then(() => {
                this.timeout(() => {
                    this.currentSelectedRecord = dxdatagrid.getKeyByRowIndex(this.openFindFormIndex);
                    dxdatagrid.selectRows([ this.currentSelectedRecord ], false);
                    this.currentRecordIndex = this.openFindFormIndex;
                    this.currentSelectedRecord.approvalGroup = data;
                    this.customEditField.approvalGroup = data;
                    if (this.formMode == this.enums.FROM_MODE_BROWSE) {
                        this.formMode = this.enums.FROM_MODE_EDIT;
                    }
                    this.setApprovalsEditModeBtnState();
                }, 100);
            });
>>>>>>> feature/Jan2020
        }
    }

    focusGridApprovalGroupField() {
        let approvalGroupField = $('#approvalGroup');
        if (approvalGroupField) {
            approvalGroupField.focus();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default PlanningApprovalTypeFormViewController;
