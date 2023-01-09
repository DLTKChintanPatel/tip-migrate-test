// LINT_TAG C9ACC24E33D84935A2519B86A09388C6B321F92C1FD67C110B48EA2233BE512D
'use strict';
import $log from 'hlog';
import ncTaskPlanTemplateController from '../ncTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import { openNcTaskCodeFindForm } from '../../../../../common/ncTaskCodeFindForm/ncTaskCodeFindForm.controller';
import {
    openPersonApprovalGroupModal
} from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';

class ncTaskPlanTemplateResultController extends ncTaskPlanTemplateController {
    constructor(ncTaskPlanTemplateResultService, dataService, $state, nctaskplantemplatedomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('ncTaskPlanTemplateResult', dataService, nctaskplantemplatedomain, ncTaskPlanTemplateResultService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = nctaskplantemplatedomain;
        this.ncTaskPlanTemplateResultService = ncTaskPlanTemplateResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.templateTaskCodeGridData = [];
        this.oldRecord = {};
        this.taskPlanTypeList = this.ncTaskPlanTemplateResultService.getTaskPlanTypeList(this.vari[0]);
        // this.gridDataCopyBeforeInserting = [];
        if (this.domain.selectedTemplateName) {
            this.dataObject = this.domain.selectedTemplateName;
            // this.dataObject.dateModified = this.dataObject.dateModified;
        }
        if (!this.domain.templateNameList) {
            this.domain.templateNameList = [];
        }
        // if (this.domain.taskPlanTemplateNameData && this.domain.taskPlanTemplateNameData.length > 0) {
        //     this.templateTaskCodeGridData = this.domain.taskPlanTemplateNameData;
        // } else if (this.domain.selectedTemplateName) {
        //     this.loadTaskCodeTemplateData();
        // }
        if (this.domain.selectedTemplateName && !this.domain.addNewTemplate) {
            this.loadTaskCodeTemplateData();
        } else {
            this.templateTaskCodeGridData = [];
        }
        this.gridListContainer = this.enums.NC_TASK_PLAN_TEMPLATE_RESULT_LIST_CONTAINER;
        this.gridListGenericName = this.enums.NC_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs();

        this.disabledUpperDataField = true;
        this.domain.taskCodeDataEdited = false;
        this.templateNameNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectTaskCodeFindForm = false;
        this.newRec = 0;
        this.continueModel = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.taskPlanTypeList = self.ncTaskPlanTemplateResultService.getTaskPlanTypeList(this.vari[0]);
        });

        $scope.$on('ADD_NEW_TEMPLATE', (event, arg) => {
            this.addNewTemplate();
        });

        $scope.$on('SAVE_NEW_TEMPLATE', function (event, arg) {
            self.saveTaskPlanUpperData();
        });

        $scope.$on('CANCEL_NEW_TEMPLATE', function (event, arg) {
            if (self.curruntGridDataCopy && self.curruntGridDataCopy.length > 0) {
                self.templateTaskCodeGridData = self.curruntGridDataCopy;
            } else {
                self.loadTaskCodeTemplateData();
            }
            self.dataObject = self.curruntDataObjectCopy;
            self.taskCodeNotes = self.currunTaskCodeNotesCopy;
            self.disabledLowerDataField = false;
            self.disabledUpperDataField = true;
            self.domain.templateNameDataEdited = false;
            self.domain.disabledNavigationBar = false;
            self.domain.addNewTemplate = false;
            self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;
        });

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.DeleteTaskCodeUpperData = true;
            self.deleteTaskCodeData();
        });

        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;
            let isAttachmentViewOnly = self.disabledLowerDataField || self.screenIsReadOnlyforBU;
            self.taskCodeAttachSettings.isViewOnly = isAttachmentViewOnly;
            self.templateTaskCodeGridData = self.domain.taskPlanTemplateNameData;
            self.taskCodeAttachSettings.attachmentGrp = 0;
            self.taskCodeNotes = "";
            if (self.templateTaskCodeGridData && self.templateTaskCodeGridData.length > 0) {
                self.selectedTaskCodeIndex = 0;
                self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedTaskCode, false);
                self.getTaskCodeNotesData(self.selectedTaskCode);
            }
            self.dataObject = self.domain.selectedTemplateName;
            self.domain.taskCodeDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.taskCodeDataEdited || self.domain.templateNameDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#taskCodeDataWarningModal').modal('show');
            }
        });
        let isAttachmentViewOnly = self.disabledLowerDataField || self.screenIsReadOnlyforBU;
        self.taskCodeAttachSettings = {
            "isViewOnly":          isAttachmentViewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        self.setupAttachBars(self.taskCodeAttachSettings);
        self.allAttachmentBarSettings = [ self.taskCodeAttachSettings ];

        $scope.$on('tip:logout', () => {
            $log.info("ncTaskPlanTemplateResult tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if (self.domain.addNewTemplate) {
            self.addNewTemplate();
        }
    }

    addNewTemplate() {
        this.domain.templateNameDataEdited = true;
        this.domain.disabledNavigationBar = true;
        this.curruntGridDataCopy = angular.copy(this.templateTaskCodeGridData);
        this.curruntDataObjectCopy = angular.copy(this.dataObject);
        this.currunTaskCodeNotesCopy = angular.copy(this.taskCodeNotes);
        this.templateTaskCodeGridData = [];
        this.dataObject = {};
        this.taskCodeNotes = "";
        this.taskCodeAttachSettings.attachmentGrp = 0;
        this.taskCodeAttachSettings.businessUnit = this.userData.businessUnit;
        this.disabledLowerDataField = true;
        this.disabledUpperDataField = false;
        this.dataObject.whoModified = this.userData.loginId;
        this.dateModified = new Date();
        this.dataObject.dateModified = this.dateToFrmtDate(this.dateModified);
        this.screenIsReadOnlyforBU = false;
    }

    updateTemplateDesc() {
        this.disabledLowerDataField = true;
        this.disabledUpperDataField = false;
        this.domain.templateNameDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.dataObject.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.dataObject.templateUlsn,
            "templateName":            this.dataObject.templateName,
            "templateDesc":            this.dataObject.templateDesc,
            "businessUnit":            this.userData.businessUnit,
            "whoModified":             this.userData.loginId,
            "dateModified":            this.getCurrentDate(),
            "LastQueriedTemplateName": this.domain.lastQueried.templateName,
            "LastQueriedTemplateDesc": this.domain.lastQueried.templateDesc
        };
        this.dataService.saveTaskPlanUpperData(params)
            .then(data => {
                $log.info('saveTaskPlanUpperData: ', data);
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element('#taskCodeDataWarningModal').modal('show');
                } else if (data.data.templateNameList) {
                    this.disabledLowerDataField = false;
                    this.disabledUpperDataField = true;
                    this.domain.disabledNavigationBar = false;
                    this.domain.templateNameDataEdited = false;
                    this.domain.selectedTemplateName = data.data.templateNameList.filter(savedRow=>savedRow.templateName === this.dataObject.templateName && savedRow.businessUnit === this.userData.businessUnit)[0];
                    this.addOrUpdateToGridList();
                    this.domain.addNewTemplate = false;
                    this.dataObject = this.domain.selectedTemplateName;
                    this.dateModified = this.dataObject.dateModified;
                }
            });
    }

    addOrUpdateToGridList() {
        if ( this.domain.addNewTemplate ) {
            this.domain.originalGridData.push(this.domain.selectedTemplateName);
            this.domain.templateNameList.push(this.domain.selectedTemplateName);
            this.domain.selectedTemplateNameIndex = ( this.domain.templateNameList.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.selectedTemplateName, 'ncTaskPlanTemplateUppPk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.selectedTemplateName;
            }

            this.domain.selectedTemplateNameIndex = this.findIndexFromList(this.domain.templateNameList, this.domain.selectedTemplateName, 'ncTaskPlanTemplateUppPk');
            if (this.domain.selectedTemplateNameIndex >= 0) {
                this.domain.templateNameList[this.domain.selectedTemplateNameIndex] = this.domain.selectedTemplateName;
            }
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
            this.removeFromGrid();
            if (this.domain.templateNameList.length > 0) {
                this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
                this.dataObject = this.domain.selectedTemplateName;
                this.dateModified = this.domain.selectedTemplateName.dateModified;
                this.loadTaskCodeTemplateData();
            } else {
                this.domain.selectedTemplateName = {};
                this.dataObject = this.domain.selectedTemplateName;
                this.dateModified = null;
                this.domain.taskPlanTemplateNameData = [];
                this.templateTaskCodeGridData = [];
            }
            this.domain.disabledNavigationBar = false;
        });
        this.DeleteTaskCodeUpperData = false;
    }

    loadTaskCodeTemplateData() {
        if (this.domain.selectedTemplateName) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "templateUlsn": this.domain.selectedTemplateName.templateUlsn
            };
            this.dataService.getNcTaskPlanTemplateNameData(params)
                .then(data => {
                    $log.info('getNcTaskPlanTemplateNameData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#taskCodeDataWarningModal').modal('show');
                    } else {
                        this.domain.taskPlanTemplateNameData = data.data.taskPlanTemplateNameData;
                        this.templateTaskCodeGridData = data.data.taskPlanTemplateNameData;
                        getGridInstance(this.gridListContainer).refresh();
                    }
                });
        } else {
            this.domain.taskPlanTemplateNameData = [];
            this.templateTaskCodeGridData = [];
        }
    }

    addTaskCodeData() {
        this.domain.taskCodeDataEdited = true;
        this.templateNameNewRecord = true;
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "ncTaskPlanTemplateLowPk": 0,
            "taskSequence":            this.findNextSequenceNumber(),
            "preventPriorTaskEditSeq": "N",
            "taskPlanType":            "B"
        };
        this.templateTaskCodeGridData.push(params);
        this.selectedTaskCodeIndex = this.templateTaskCodeGridData.length - 1;
        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
        this.newRec = this.selectedTaskCodeIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedTaskCodeIndex);
        this.taskCodeAttachSettings.attachmentGrp = 0;
        this.taskCodeAttachSettings.businessUnit = this.userData.businessUnit;
        this.taskCodeNotes = "";
    }

    findNextSequenceNumber () {
        let newSequence = 0;
        if (this.templateTaskCodeGridData && this.templateTaskCodeGridData.length > 0) {
            let sequences = this.templateTaskCodeGridData.map(ele =>  parseInt(ele.taskSequence));
            if ( sequences.length > 0 ) {
                newSequence = Math.max.apply( null, sequences );
            } else {
                newSequence = 0;
            }
        }
        return ++newSequence;
    }

    deleteTaskCodeData() {
        if (this.DeleteTaskCodeUpperData) {
            this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        } else {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        }
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        } else {
            this.deleteTaskCode();
        }
    }

    modelClickNo() {
        this.DeleteTaskCodeUpperData = false;
    }

    deleteTaskCode() {
        let params = {
            "ncTaskPlanTemplateLowPk": this.selectedTaskCode.ncTaskPlanTemplateLowPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskCodeTemplateData(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#taskCodeDataWarningModal').modal('show');
            } else {
                this.templateTaskCodeGridData.splice(this.selectedTaskCodeIndex, 1);
                if (this.templateTaskCodeGridData.length > 0) {
                    if (this.selectedTaskCodeIndex == 0) {
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    } else {
                        this.selectedTaskCodeIndex--;
                        this.newRec = this.selectedTaskCodeIndex;
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedTaskCode, false);
                }
                this.templateTaskCodeGridData = data.data.taskPlanTemplateNameData;
                this.domain.taskPlanTemplateNameData = data.data.taskPlanTemplateNameData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveTaskCodeData() {
        if (!this.isValidToSave()) {
            return;
        }

        saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
            let data = [];
            let param = {
                "ncTaskPlanTemplateLowPk": this.selectedTaskCode.ncTaskPlanTemplateLowPk ? 0 : this.selectedTaskCode.ncTaskPlanTemplateLowPk,
                "taskCode":                this.selectedTaskCode.taskCode ? this.selectedTaskCode.taskCode.toUpperCase() : null,
                "businessUnit":            this.userData.businessUnit,
                "taskSequence":            this.selectedTaskCode.taskSequence || this.findNextSequenceNumber(),
                "taskDesc":                this.selectedTaskCode.taskDesc ? this.selectedTaskCode.taskDesc : null,
                "assignTo":                this.selectedTaskCode.assignTo ? this.selectedTaskCode.assignTo : null,
                "preventPriorTaskEditSeq": this.selectedTaskCode.preventPriorTaskEditSeq,
                "taskPlanType":            this.selectedTaskCode.taskPlanType,
                "attachGrpTaskPlan":       this.selectedTaskCode.attachGrpTaskPlan,
                "skillLevel":              this.selectedTaskCode.skillLevel,
                "memoText":                this.selectedTaskCode.memoText
            };
            data.push(param);
            if (!this.multiSelectTaskCodeFindForm) {
                this.saveNctaskCodeTemplateData(data);
            }
        });
    }

    rowCancelChanges() {
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            if (this.templateNameNewRecord == true) {
                this.templateTaskCodeGridData.splice(this.selectedTaskCodeIndex, 1);
                if (this.templateTaskCodeGridData.length > 0) {
                    if (this.selectedTaskCodeIndex == 0) {
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    } else {
                        this.selectedTaskCodeIndex--;
                        this.newRec = this.selectedTaskCodeIndex;
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedTaskCode, false);
                    this.getTaskCodeNotesData(this.selectedTaskCode);
                }
            } else {
                this.selectedTaskCode = angular.copy(this.selectedTaskCodeCopy);
                this.templateTaskCodeGridData[this.selectedTaskCodeIndex] = this.selectedTaskCode;
                this.getTaskCodeNotesData(this.selectedTaskCode);
            }

            this.domain.taskCodeDataEdited = false;
            this.templateNameNewRecord = false;
        });
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.ncTaskPlanTemplateResultService.getListGridColumns(this.vari[0], this.taskPlanTypeList);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": '!vm.domain.screenIsViewOnly',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedTaskCodeIndex = 0;
                if (self.templateTaskCodeGridData) {
                    self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                }
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.taskCodeDataEdited == false && e.selectedRowsData[0]) {
                self.selectedTaskCodeIndex = self.templateTaskCodeGridData.indexOf(e.selectedRowsData[0]);
                self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                self.getTaskCodeNotesData(self.templateTaskCodeGridData[self.selectedTaskCodeIndex]);
            } else {
                e.component.selectRowsByIndexes(self.selectedTaskCodeIndex);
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.screenIsReadOnlyforBU) {
                self.disableDeleteButton = true;
                e.component.columnOption("taskCode", "allowEditing", false);
                e.component.columnOption("taskSequence", "allowEditing", false);
                e.component.columnOption("assignTo", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("taskCode", "allowEditing", true);
                e.component.columnOption("taskSequence", "allowEditing", true);
                e.component.columnOption("assignTo", "allowEditing", true);
            }
            if (self.domain.taskCodeDataEdited == false) {
                self.newRec = self.templateTaskCodeGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            if (this.domain.taskCodeDataEdited == false) {
                self.selectedTaskCodeCopy = angular.copy(self.selectedTaskCode);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.templateTaskCodeGridData.indexOf(e.data);
            if (self.domain.taskCodeDataEdited == true && index != self.selectedTaskCodeIndex) {
                e.cancel = true;
            } else {
                if (e.data.ncTaskPlanTemplateLowPk) {
                    self.oldRecord.ncTaskPlanTemplateLowPk = e.data.ncTaskPlanTemplateLowPk;
                }
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.templateTaskCodeGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'taskCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.taskCode) {
                            container.append(`${options.data.taskCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridTaskCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, cellInfo) => {
                        $("<div class='cell-findform-editbox'>")
                            .dxTextBox({
                                "value":          cellInfo.data.taskCode,
                                "onValueChanged": (e) => {
                                    cellInfo.setValue(e.value.toUpperCase());
                                    self.domain.taskCodeDataEdited = true;
                                    cellInfo.data.taskCode = e.value.toUpperCase();
                                    self.loadTaskCodeDetails(cellInfo.data);
                                }
                            })
                            .appendTo(cellElement);
                        if (cellInfo.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
                            cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openGridTaskCodeFindForm(${cellInfo.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_TASK_CODE
                        },
                    ];
                }
                if (col.dataField === 'assignTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assignTo) {
                            container.append(`${options.data.assignTo} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $("<div class='cell-findform-editbox'>")
                            .dxTextBox({
                                "value":          options.data.assignTo,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.domain.taskCodeDataEdited = true;
                                    options.data.assignTo = e.value;
                                    self.refreshDataGrid();
                                }
                            }).appendTo(cellElement);
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU ) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right cell-findform-edit" 
                            style="pointer-events: auto;cursor: pointer;" ng-click = "vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onRowUpdating = (e) => {
            if (e.newData.taskCode && e.oldData.taskCode !== e.newData.taskCode) {
                $log.info('onRowUpdating : TaskCode Updated ', e);
                e.newData.taskCode = e.newData.taskCode.toUpperCase();
                //self.loadTaskCodeDetails(e.newData);
            }
        };

        /*gridConfig.onRowUpdated = (e) => {
            if (e.newData.taskCode && e.oldData.taskCode !== e.newData.taskCode) {
                self.loadTaskCodeDetails(e.newData);
            }
        };*/

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "taskCode") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.taskCode = args.value ? args.value.toUpperCase() : null;
            //         self.domain.taskCodeDataEdited = true;
            //         self.loadTaskCodeDetails(e.row.data);
            //     };
            // }
            if (e.dataField == "taskSequence") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.taskSequence = args.value ? args.value : 0;
                    self.domain.taskCodeDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.gridListContainer, self.gridListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], false );
        };

        return gridConfig;
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.refresh();
    }

    loadTaskCodeDetails(newRow) {
        let params = {
            "taskCode":     newRow.taskCode,
            "businessUnit": this.userData.businessUnit,
        };
        let datagrid = getGridInstance(this.gridListContainer);
        let selectedRows = datagrid.getSelectedRowsData();
        this.LocationGridkey = selectedRows[0];
        //var index = datagrid.indexOf(newRow);
        //this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        //this.gridDataCopyBeforeInserting = angular.copy(this.templateTaskCodeGridData);
        this.oldRecord = this.LocationGridkey;
        this.dataService.findTaskCodeList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                if (data.data.taskCodeList && data.data.taskCodeList.length == 1) {
                    let taskCodeRowData = data.data.taskCodeList[0];
                    this.LocationGridkey.taskCode = taskCodeRowData.taskCode;
                    this.LocationGridkey.taskDesc = taskCodeRowData.taskDesc;
                    this.LocationGridkey.taskSequence = 1;
                    this.LocationGridkey.skillLevel = taskCodeRowData.skillLevel;
                    this.LocationGridkey.preventPriorTaskEditSeq = taskCodeRowData.preventPriorTaskEditSeq;
                    this.LocationGridkey.taskPlanType = taskCodeRowData.taskPlanType;
                    this.LocationGridkey.whoModified = taskCodeRowData.whoModified;
                    this.LocationGridkey.dateModified = this.getCurrentDate();
                    this.LocationGridkey.memoText = taskCodeRowData.memoText;
                    this.taskCodeNotes = taskCodeRowData.memoText;
                    if (taskCodeRowData.attachGrpTaskPlan) {
                        var copyAttachmentsDTO = {
                            "copyFromAttachmentDTO": {},
                            "copyToAttachmentDTO":   {}
                        };
                        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = taskCodeRowData.businessUnit;
                        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = taskCodeRowData.attachGrpTaskPlan;
                        copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                        copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                        copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                        copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.LocationGridkey.attachGrpTaskPlan ? this.LocationGridkey.attachGrpTaskPlan : 0;
                        this.dataService.copyAttachments( copyAttachmentsDTO ).then( result => {
                            this.taskCodeAttachSettings.attachmentGrp = result.data;
                            this.LocationGridkey.attachGrpTaskPlan = result.data;
                        } );
                    }
                    this.taskCodeAttachSettings.businessUnit = this.userData.businessUnit;
                    this.LocationGridkey.businessUnit = this.userData.businessUnit;
                    this.domain.taskCodeDataEdited = true;
                }
            }
        });
    }

    //Find Form Start
    openTaskCodeFindForm() {
        angular.element('#taskCodeQuery').modal('show');
        this.multiSelectTaskCodeFindForm = true;
        openNcTaskCodeFindForm(this, true);
    }

    openGridTaskCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        //this.gridDataCopyBeforeInserting = angular.copy(this.templateTaskCodeGridData);
        this.oldRecord = this.LocationGridkey;

        angular.element('#taskCodeQuery').modal('show');
        this.multiSelectTaskCodeFindForm = false;
        openNcTaskCodeFindForm(this, false);
    }
    

    ncTaskCodeFindFormGridClickOK(data) {
        angular.element('#taskCodeQuery').modal('hide');
        if (this.multiSelectTaskCodeFindForm && this.isValidForMultipleInsert(data)) {
            this.prepareMultiSelectDataForSaving(data);
        } else {
            this.LocationGridkey.taskCode = data[0].taskCode;
            this.LocationGridkey.taskDesc = data[0].taskDesc;
            // this.LocationGridkey.taskSequence = 1;
            this.LocationGridkey.skillLevel = data[0].skillLevel;
            this.LocationGridkey.preventPriorTaskEditSeq = data[0].preventPriorTaskEditSeq;
            this.LocationGridkey.taskPlanType = data[0].taskPlanType;
            this.LocationGridkey.whoModified = data[0].whoModified;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.memoText = data[0].memoText;
            this.taskCodeNotes = data[0].memoText;
            if (data[0].attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = data[0].businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = data[0].attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.LocationGridkey.attachGrpTaskPlan ? this.LocationGridkey.attachGrpTaskPlan : 0;
                this.dataService.copyAttachments( copyAttachmentsDTO ).then( result => {
                    this.taskCodeAttachSettings.attachmentGrp = result.data;
                    this.LocationGridkey.attachGrpTaskPlan = result.data;
                } );
            }
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.taskCodeDataEdited = true;
        }
    }

    prepareMultiSelectDataForSaving(data) {
        var promiseList = [];
        let self = this;
        data.forEach( function (recordData ) {
            if (recordData.attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = recordData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = recordData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.dataService.copyAttachments( copyAttachmentsDTO ).then( result => {
                    recordData.attachGrpTaskPlan = result.data;
                });
                promiseList.push(promise);
            }
            recordData.businessUnit = self.userData.businessUnit;
        });
        Promise.all( promiseList ).then( function () {
            self.saveNctaskCodeTemplateData(data);
        } );
    }

    openPersonApprovalGroupModal(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        //this.gridDataCopyBeforeInserting = angular.copy(this.templateTaskCodeGridData);
        this.oldRecord = this.LocationGridkey;

        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.LocationGridkey.assignTo = selectedRow[0].apprGrp;
                this.domain.taskCodeDataEdited = true;
            } else if (selectedRow[0].loginId) {
                this.LocationGridkey.assignTo = selectedRow[0].loginId;
                this.domain.taskCodeDataEdited = true;
            }
        }
    }
    //Find Form End

    saveNctaskCodeTemplateData(data) {
        this.newRec = this.selectedTaskCodeIndex;

        let params = {
            "taskPlanTemplateLowerData": [],
            "templateName":              null
        };
        let nextSeqNum = this.findNextSequenceNumber();
        for (var i = 0; i < data.length; i++) {
            // var exists = false;
            // for (var j = 0; j < this.templateTaskCodeGridData.length; j++) {
            //     exists = false;

            //     if (!this.multiSelectTaskCodeFindForm && this.gridDataCopyBeforeInserting[j].taskCode && (this.gridDataCopyBeforeInserting[j].taskCode == data[i].taskCode)) {
            //         exists = true;
            //         break;
            //     } else if (this.templateTaskCodeGridData[j].taskCode == data[i].taskCode) {
            //         exists = true;
            //         break;
            //     }

            // }
            // if (!exists) {
            var taskPlanTaskCodeTemplateLower = {
                "ncTaskPlanTemplateLowPk": data[i].ncTaskPlanTemplateLowPk ? data[i].ncTaskPlanTemplateLowPk : 0,
                "templateName":            this.domain.selectedTemplateName.templateName,
                "templateUlsn":            this.domain.selectedTemplateName.templateUlsn,
                "taskCode":                data[i].taskCode,
                "taskDesc":                data[i].taskDesc,
                "taskSequence":            data[i].taskSequence || nextSeqNum,
                "preventPriorTaskEditSeq": data[i].preventPriorTaskEditSeq,
                "taskPlanType":            data[i].taskPlanType,
                "whoModified":             this.userData.loginId,
                "dateModified":            this.getCurrentDate(),
                "businessUnit":            data[i].businessUnit,
                "assignTo":                data[i].assignTo,
                "attachGrpTaskPlan":       data[i].attachGrpTaskPlan,
                "memoText":                data[i].memoText,
                "skillLevel":              data[i].skillLevel,
            };
            params.taskPlanTemplateLowerData.push(taskPlanTaskCodeTemplateLower);
            if (this.oldRecord) {
                params.oldRecordKey = this.oldRecord.ncTaskPlanTemplateLowPk ? this.oldRecord.ncTaskPlanTemplateLowPk : 0;
            }
            // } else {
            //     if (data[i].ncTaskPlanTemplateLowPk == 0) {
            //         this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
            //         angular.element('#taskCodeDataWarningModal').modal('show');
            //         this.domain.taskCodeDataEdited = true;
            //         this.templateNameNewRecord = true;

            //     } else {
            //         this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST
            //         angular.element('#taskCodeDataWarningModal').modal('show');
            //     }

            // }
            params.templateUlsn = this.domain.selectedTemplateName.templateUlsn;
            nextSeqNum++;
        }
        // if (!exists) {
        this.dataService.saveNcTaskPlanTaskCodeTemplate(params).then(result => {
            if (result.data.message) {
                if (result.data.message == "ENTER_VALID_TASK_CODE") {
                    this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
                    angular.element('#taskCodeDataWarningModal').modal('show');
                } else {
                    this.warningMessage = this.vari[0][result.data.message] || result.data.message;
                    angular.element('#taskCodeDataWarningModal').modal('show');
                }
            } else {
                if (this.multiSelectTaskCodeFindForm) {
                    this.multiSelectTaskCodeFindForm = false;
                }
                this.templateTaskCodeGridData = result.data.taskPlanTemplateNameData;
                this.domain.taskPlanTemplateNameData = result.data.taskPlanTemplateNameData;
                this.domain.taskCodeDataEdited = false;
                this.templateNameNewRecord = false;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
        // }
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getTaskCodeNotesData(data) {
        this.taskCodeAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
        this.taskCodeNotes = data.memoText;
    }

    updateText() {
        if (this.domain.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.memoText = this.taskCodeNotes;
        this.selectedTaskCode.textEdited = true;
        this.domain.taskCodeDataEdited = true;
    }

    saveAttachments(grp) {
        if (this.domain.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.attachGrpTaskPlan = grp;
        this.domain.taskCodeDataEdited = true;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateText();
                }
            });
        };
        editorConfig.readOnly = 'vm.disabledLowerDataField || vm.screenIsReadOnlyforBU';
        editorConfig.bindingOptions = {
            "value":    'vm.taskCodeNotes',
            "readOnly": 'vm.disabledLowerDataField || vm.screenIsReadOnlyforBU',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isValidToSave() {
        if (this.isNullOrEmptyString(this.selectedTaskCode.taskCode)) {
            this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
            angular.element('#taskCodeDataWarningModal').modal('show');
            return false;
        }

        //NP: according to the requirement stated in TWJ-8786 following code is 
        //commented to let user create task using same task code in a 
        // NC task template module 

        // if (this.templateTaskCodeGridData.map(item => {
        //     return item.taskCode;
        // }).indexOf(this.selectedTaskCode.taskCode) != this.templateTaskCodeGridData.map(item => {
        //     return item.taskCode;
        // }).lastIndexOf(this.selectedTaskCode.taskCode)) {
        //     this.warningMessage = this.vari[0].A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER;
        //     angular.element('#taskCodeDataWarningModal').modal('show');
        //     return false;
        // }

        return true;
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        //NP: according to the requirement stated in TWJ-8786 following code is commented to let 
        //user create task using same task code when using insert multiple in 
        // NC task template module 

        // let exist = relationList.some(item => this.templateTaskCodeGridData.some(item2 => item2.taskCode == item.taskCode));
        // if (exist) {
        //     this.warningMessage = this.vari[0].A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER;
        //     angular.element('#taskCodeDataWarningModal').modal('show');
        //     return false;
        // }

        return true;
    }
}

export default ncTaskPlanTemplateResultController;
