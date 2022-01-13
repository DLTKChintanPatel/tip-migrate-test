// LINT_TAG 658DCBE64E90D4C2064621584B1F57169DA35D08B3EED5AA7F28B60DBAEADB96
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
//import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../grid/grid.controller';

import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
class DMCategoryFormViewController extends DMCategoryController {
    // eslint-disable-next-line function-paren-newline
    constructor(
        //For Component
        dataService, $state, $stateParams, $q, $scope,
        //For Base
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService,
        /*For DM category form */
        dmCategoryFormViewService, $compile) {
        // eslint-disable-next-line function-paren-newline
        super(
            //For component
            'dmCategoryFormView', dataService, $state, $stateParams, $q, $scope,
            //For Base
            dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService);

        //Default params
        this.$compile = $compile;
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = dmcategorydomain;

        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        let accsessTypeObj = this.userData.menuAccessMap["DMfrmDmCategoryCode649"];
        this.accessType = accsessTypeObj ? accsessTypeObj.accessType : "N";

        this.readOnly = this.accessType != 'E';

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Setup record
        this.record = {
            "dmCategory":        '',
            "dmCategoryDesc":    '',
            "businessUnit":      '',
            "appliesToDmViewer": 'F'
        };

        this.disabledState = {
            "dmCategory":        true,
            "dmCategoryDesc":    true,
            "businessUnit":      true,
            "appliesToDmViewer": true
        };

        //BROWSE MODE
        if (this.domain.formMode != this.enums.FROM_MODE_NEW) {
            this.setFormBrowseMode();
        }
        $scope.$on('DM_CATEGORY_RECORD_CHANGED', function (event, arg) {
            self.setFormBrowseMode();
            self.setApprovalsBrowseModeBtnState();
        });

        //EDIT MODE/NEW MODE
        $scope.$on('DM_CATEGORY_ACCEPT', function (event, arg) {
            self.saveChanges();
        });
        $scope.$on('DM_CATEGORY_CANCEL', function (event, arg) {
            self.cancelEditChanges();
        });

        //NEW MODE
        if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            self.setFormNewMode();
        }
        $scope.$on('DM_CATEGORY_ADD', function (event, arg) {
            self.setFormNewMode();
        });

        //DELETE MODE
        $scope.$on('DM_CATEGORY_DELETED', function (event, arg) {
            self.setFormBrowseMode();
        });

        this.setupApprovalGrid();

        $scope.$on('$stateChangeStart', function (event) {
            if (self.valueChangedEnabled()) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessAssetCriticalityFormView').modal('show');
            }
        });
    }

    cleanup(eventType, event) {
        switch (eventType) {
            case "stateChange":
                if (this.domain.formMode == this.enums.FROM_MODE_EDIT ||
                    this.domain.formMode == this.enums.FROM_MODE_NEW) {
                    event.preventDefault();
                } else {
                    super.cleanup();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
    }

    checkBoxToggled() {
        this.valueChanged();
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

    valueChangedEnabled() {
        if (this.domain.formMode == this.enums.FROM_MODE_EDIT ||
            this.domain.formMode == this.enums.FROM_MODE_NEW) {
            return true;
        } else {
            return false;
        }
    }

    setFormBrowseMode() {
        let record = this.domain.currentSelectedRecord;

        if (record == null) record = {};
        // record.appliesToDmViewer =
        //     record.appliesToDmViewer == 'T' ? true : false;

        //Set enable/disable state
        this.disabledState.dmCategory = true;
        this.disabledState.dmCategoryDesc = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.appliesToDmViewer = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.businessUnit = true;

        this.timeout(() => {
            this.record = angular.copy(record);
            this.domain.setBrowseModeBtnState();
            this.loadApprovalsList();
        }, 0);

        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
    }

    setFormEditMode() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_EDIT;
        //@TODO: Disable Tabs
    }

    setFormNewMode() {
        //Set enable/disable state
        this.disabledState.dmCategory = false;
        this.disabledState.dmCategoryDesc = false;
        this.disabledState.businessUnit = true;
        this.disabledState.appliesToDmViewer = false;

        //Update model
        this.timeout(() => {
            this.record = {
                "dmCategory":        '',
                "dmCategoryDesc":    '',
                "businessUnit":      this.userData.businessUnit,
                "appliesToDmViewer": 'F'
            };

            //Disable/Clear the grid.
            this.resetApprovalsDomain();
        }, 0);
    }

    cancelEditChanges() {
        this.setFormBrowseMode();
    }

    saveChanges() {
        let saveParam = {
            "dmCategory":   this.record,
            "rStatus":      this.record.rstatus,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.formMode == this.enums.FROM_MODE_NEW
        };
        // saveParam.dmCategory.appliesToDmViewer =
        //     saveParam.dmCategory.appliesToDmViewer == true ? 'T' : 'F';

        if (this.domain.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateEditedRecord()) {
            return;
        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW
            && !this.validateNewRecord()) {
            return;
        }

        this.dmCategoryFormViewService.updateSaveDmCategory(saveParam)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            //@TODO Set Focus on code
                        });
                } else {
                    if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
                        this.domain.recordInserted(data.dmCategory);
                    } else {
                        this.domain.recordUpdated(data.dmCategory);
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
        if (!this.record.dmCategory) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DM_CATEGORY_CODE_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    //@TODO Set focus on code
                });

            return false;
        }
        return true;
    }

    /*Start Approval Grid*/
    setupApprovalGrid() {
        //APPROVALS/NOTIFICATION
        this.gridListContainer = 'dmCategoryApprovalsGridContainer';
        this.gridParameters = {
            "containerName":            this.gridListContainer,
            "stateGenericName":         'dmCategoryApprovalsGridGenericName',
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[this.gridListContainer]
        };
        this.gridParameters.gridConfig = this.getListGridConfig(this);
        this.resetApprovalsDomain();
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "dataField":           'dmCategory',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "dataField":           'businessUnit',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "dataField":           'dmCatToAprovalsPk',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang.PERSON_APPROVAL_GROUP,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataType":     'number',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGNMENT_ORDER,
                "allowEditing": true
            },
            {
                "alignment":          'center',
                "dataField":          'approvals',
                "caption":            lang.APPROVAL,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang.NOTIFICATION,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
        ];
        return columns;
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);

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

        //Add custom Columns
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
                        if (self.domain.currentSelectedRecord && self.domain.currentSelectedRecord.businessUnit && self.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit ) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.approvalGroup,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.gridValueChanged('approvalGroup', e.value);
                                }
                            });
                        if (self.domain.currentSelectedRecord && self.domain.currentSelectedRecord.businessUnit && self.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right" 
                            style="position: relative;pointer-events: auto;cursor: pointer;margin-top: -20px; width: 20.57px; height: 0px; padding-right: 6px" ng-click="vm.openFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        //***Editing Start
        // gridConfig['editing'] = {
        //     "mode": 'row',
        // };

        gridConfig.onInitNewRow = (e) => {
            //Default values
            e.data.approvals = true;
            e.data.notification = true;
        };

        gridConfig.onRowInserting = (e) => {
            e.cancel = self.saveAprovalRecord(e.data);
        };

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
            if (e.parentType == 'dataRow') {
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
                        e.row.data.asmntOrder = args.value;
                        self.gridValueChanged('asmntOrder', args.value);
                    };
                    e.editorOptions.onKeyDown = function (args) {
                        self.gridKeyDown('asmntOrder', args);
                    };
                }
                if (e.dataField == "approvals") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        e.row.data.approvals = args.value;
                        self.gridValueChanged('approvals', args.value);
                    };
                }
                if (e.dataField == "notification") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        e.row.data.notification = args.value;
                        self.gridValueChanged('notification', args.value);
                    };
                }
            }
        };
        //***End */

        //Selection Handle/Double click editing***
        gridConfig.onSelectionChanged = (e) => {
            //Do not select/edit another row if there is already a row editing
            if (self.formMode == self.enums.FROM_MODE_EDIT ||
                self.formMode == self.enums.FROM_MODE_NEW) {
                var selectedRows = e.selectedRowKeys;
                e.component.deselectRows(selectedRows);
            } else {
                this.currentRecordIndex = this.visibleItems.indexOf(e.selectedRowKeys[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.rowType !== "data") {
                return;
            }

            //Do not select/edit another row if there is already a row editing
            if (self.formMode == self.enums.FROM_MODE_EDIT ||
                self.formMode == self.enums.FROM_MODE_NEW) {
                return;
            }

            //Focus current row
            this.currentRecordIndex = e.rowIndex;
            self.selectRow(e.data);
            self.customEditField.approvalGroup = e.data.approvalGroup;
            self.oldDataForCancel = angular.copy(e.data);

            //On double click enable, editing, check if its eligible to edit
            if (self.isReadOnly(self.domain.currentSelectedRecord)) {
                return;
            }

            if (gridDoubleClick(e)) {
                self.customEditField.approvalGroup = e.data.approvalGroup;
                self.oldDataForCancel = angular.copy(e.data);
                e.component.editRow(e.rowIndex);
            }
        };
        //**End */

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
        this.currentSelectedRecord = datagrid.getKeyByRowIndex(this.currentRecordIndex);
        datagrid.saveEditData().done((e) => {
            datagrid.deleteRow(this.currentRecordIndex);
        });
    }

    delete() {
        let record = this.currentSelectedRecord;
        this.dmCategoryFormViewService
            .deleteDMCatToApprovalRecord(record).then(response => {
                if (response.message != 'RECORD_DELETED') {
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
        this.formMode = this.enums.FROM_MODE_NEW;
        // this.setFormNewMode();
        this.customEditField.approvalGroup = '';
        this.timeout(() => {
            this.setApprovalsEditModeBtnState();
        }, 0);
        let datagrid = getGridInstance(this.gridParameters.containerName);
        const row = {
            "dmCategory":        null,
            "businessUnit":      null,
            "dmCatToAprovalsPk": null,
            "approvalGroup":     null,
            "asmntOrder":        null,
            "approvals":         'T',
            "notification":      'T'
        };
        // datagrid.addRow();
        this.gridData.push(row);
    }

    cancelChange() {
        if (this.formMode == this.enums.FROM_MODE_EDIT) {
            this.currentSelectedRecord.approvalGroup
                = this.oldDataForCancel.approvalGroup;
            this.currentSelectedRecord.asmntOrder
                = this.oldDataForCancel.asmntOrder;
            this.currentSelectedRecord.approvals
                = this.oldDataForCancel.approvals;
            this.currentSelectedRecord.notification
                = this.oldDataForCancel.notification;
        }
        let datagrid = getGridInstance(this.gridParameters.containerName);
        datagrid.cancelEditData();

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
            if (that.formMode == that.enums.FROM_MODE_EDIT) {
                that.saveAprovalRecord()
                    .done(() => {

                    })
                    .fail(() => {
                        datagrid.editRow(this.currentRecordIndex);
                    });
            } else {
                that.saveAprovalRecord(this.customEditField)
                    .done(() => {

                    })
                    .fail(() => {
                        datagrid.editRow(this.currentRecordIndex);
                    });
            }
        });
    }

    saveAprovalRecord(data, e) {
        var d = $.Deferred();

        let saveParam = {
            "isNew":        this.formMode == this.enums.FROM_MODE_NEW,
            "businessUnit": this.userData.businessUnit
        };

        if (this.formMode == this.enums.FROM_MODE_NEW) {
            saveParam.dmCatToAprovals = data;
            saveParam.dmCatToAprovals.dmCategory = this.record.dmCategory;
            saveParam.dmCatToAprovals.businessUnit = this.userData.businessUnit;
        } else {
            saveParam.dmCatToAprovals = this.visibleItems[this.currentRecordIndex];
        }

        saveParam.dmCatToAprovals.approvalGroup = this.customEditField.approvalGroup;

        saveParam.dmCatToAprovals.approvals =
            saveParam.dmCatToAprovals.approvals ? 'T' : 'F';
        saveParam.dmCatToAprovals.notification =
            saveParam.dmCatToAprovals.notification ? 'T' : 'F';

        if (this.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateApprovalEditedRecord()) {
            return;
        } else if (this.formMode == this.enums.FROM_MODE_NEW
            && !this.validateApprovalNewRecord()) {
            return;
        }

        this.dmCategoryFormViewService.updateDMCatToApproval(saveParam)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            d.reject(warningMessage);
                        });
                } else {
                    //this.curr.0
                    this.setApprovalsBrowseModeBtnState();
                    this.scope.$broadcast('DM_CATEGORY_RECORD_CHANGED');
                    d.resolve();
                }
            });

        return d.promise();
    }

    loadApprovalsList() {
        let params = {
            "dmCategory":   this.record.dmCategory,
            "businessUnit": this.userData.businessUnit,
        };

        this.dmCategoryFormViewService.getDMCatToApprovalList(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData = [];
                    this.currentRecordIndex = -1;
                    this.currentSelectedRecord = null;

                    if (data.dmCatToAprovalsList != null) {
                        this.gridData = data.dmCatToAprovalsList;

                        this.currentRecordIndex = -1;
                        this.currentSelectedRecord = {};
                    }
                }
            });
    }

    validateApprovalEditedRecord() {
        if (!this.record.dmCategory) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    //@TODO Set focus on code
                });

            return false;
        }
        return true;
    }

    validateApprovalNewRecord() {
        if (!this.record.dmCategory) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    //@TODO Set focus on code
                });

            return false;
        }
        return true;
    }

    resetApprovalsDomain() {
        this.resetBtnState();
        this.gridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.visibleItems = [];
        this.customEditField = {};
    }

    resetBtnState() {
        this.disableBtn = {
            "First":  true,
            "Prev":   true,
            "Next":   true,
            "Last":   true,
            "New":    this.isReadOnly(this.domain.currentSelectedRecord),
            "Delete": true,
            "Accept": true,
            "Cancel": true
        };
    }

    isReadOnly(data) {
        if (data && data.businessUnit != this.userData.businessUnit) {
            return true;
        }
        return this.readOnly;
    }

    /*Navigations */
    firstRecord() {
        this.selectRow(this.visibleItems[0]);
    }

    prevRecord() {
        let index = this.currentRecordIndex - 1;
        this.selectRow(this.visibleItems[index]);
    }

    nextRecord() {
        let index = this.currentRecordIndex + 1;
        this.selectRow(this.visibleItems[index]);
    }

    lastRecord() {
        let index = this.visibleItems.length - 1;
        this.selectRow(this.visibleItems[index]);
    }

    /* Button States*/
    setApprovalsBrowseModeBtnState() {
        this.formMode = this.enums.FROM_MODE_BROWSE;

        let index = this.currentRecordIndex;

        if (this.visibleItems.length > 1) {
            this.disableBtn = {
                "First": index == 0,
                "Prev":  index == 0,
                "Next":  index == (this.visibleItems.length - 1),
                "Last":  index == (this.visibleItems.length - 1),

                "New": this.isReadOnly(this.domain.currentSelectedRecord),

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || this.isReadOnly(this.domain.currentSelectedRecord),

                "Accept": true,
                "Cancel": true
            };
        } else {
            this.disableBtn = {
                "First": true,
                "Prev":  true,
                "Next":  true,
                "Last":  true,

                "New": this.isReadOnly(this.domain.currentSelectedRecord),

                "Delete": (this.visibleItems.length == 0)
                    || (this.currentRecordIndex == -1)
                    || this.isReadOnly(this.domain.currentSelectedRecord),
                "Accept": true,
                "Cancel": true
            };
        }
    }

    setApprovalsEditModeBtnState() {
        this.disableBtn = {
            "First":  true,
            "Prev":   true,
            "Next":   true,
            "Last":   true,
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
        dataGrid.selectRows(row, false);
        this.setApprovalsBrowseModeBtnState();
        this.formMode = this.enums.FROM_MODE_BROWSE;
    }

    gridValueChanged(field, value) {
        if (this.formMode == this.enums.FROM_MODE_BROWSE)
            this.formMode = this.enums.FROM_MODE_EDIT;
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

    //**Find Form Related */

    openFindForm(index) {
        this.openFindFormIndex = index;
        openPersonApprovalGroupModal(this, "DM_CATEGORY_APPROVALS_NOTIFICATION");
    }

    reassignPersonGroup(data) {
        if (data) {
            let dxdatagrid = getGridInstance(this.gridParameters.containerName);
            this.currentSelectedRecord = dxdatagrid.getKeyByRowIndex(this.openFindFormIndex);
            this.currentRecordIndex = this.openFindFormIndex;
            this.currentSelectedRecord.approvalGroup = data;
            this.customEditField.approvalGroup = data;
            dxdatagrid.cellValue(this.currentRecordIndex, 'approvalGroup', data);
            this.gridValueChanged('approvalGroup', data);
        }
    }

    /*End Approval Grid */
}

export default DMCategoryFormViewController;
