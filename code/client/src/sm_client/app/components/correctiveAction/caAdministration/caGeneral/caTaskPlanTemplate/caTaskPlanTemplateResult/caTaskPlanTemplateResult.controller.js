
// LINT_TAG 6EB60730FF168322D134C89042487E923A74CAB3FC2AC2CE8BD49849C9F717D4
'use strict';
import $log from 'hlog';
import caTaskPlanTemplateController from '../caTaskPlanTemplate.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import { openCaCodeFindForm } from '../../../../../common/caCodeFindForm/caCodeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../../attachmentBar/attachmentBar';
import {
    openPersonApprovalGroupModal
} from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class caTaskPlanTemplateResultController extends caTaskPlanTemplateController {
    constructor(caTaskPlanTemplateResultService, dataService, $state, cataskplantemplatedomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('caTaskPlanTemplateResult', dataService, cataskplantemplatedomain, caTaskPlanTemplateResultService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = cataskplantemplatedomain;
        this.caTaskPlanTemplateResultService = caTaskPlanTemplateResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.templateCaCodeGridData = [];
        // this.oldRecord = {};
        this.taskPlanTypeList = this.caTaskPlanTemplateResultService.getTaskPlanTypeList(this.vari[0]);
        // this.gridDataCopyBeforeInserting = [];
        if (this.domain.selectedTemplateName) {
            this.dataObject = this.domain.selectedTemplateName;
            this.curruntDataObjectCopy = angular.copy(this.dataObject);
            this.dateModified = this.frmtDateToDate(this.dataObject.dateModified);
        }
        if (!this.domain.templateNameList) {
            this.domain.templateNameList = [];
        }
        if (this.domain.taskPlanTemplateNameData && this.domain.taskPlanTemplateNameData.length > 0) {
            this.templateCaCodeGridData = this.domain.taskPlanTemplateNameData;
            this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData );
        } else if (this.domain.selectedTemplateName && !this.domain.addNewTemplate) {
            this.loadCaCodeTemplateData();
        }
        this.caTaskPlanTemplateResultListGridContainer = this.enums.CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GRID_CONTAINER;
        this.caTaskPlanTemplateResultListGenericName = this.enums.CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs();

        this.disabledUpperDataField = true;
        this.domain.caCodeDataEdited = false;
        this.templateNameNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectCaCodeFindForm = false;
        this.newRec = 0;
        this.continueModel = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.taskPlanTypeList = self.caTaskPlanTemplateResultService.getTaskPlanTypeList(this.vari[0]);
        });

        $scope.$on('ADD_NEW_TEMPLATE', (event, arg) => {
            this.addNewTemplate();
        });

        $scope.$on('SAVE_NEW_TEMPLATE', function (event, arg) {
            self.saveTaskPlanUpperData();
        });

        $scope.$on('CANCEL_NEW_TEMPLATE', function (event, arg) {
            if (self.curruntGridDataCopy && self.curruntGridDataCopy.length > 0) {
                self.templateCaCodeGridData = angular.copy(self.curruntGridDataCopy);
            } else {
                self.loadCaCodeTemplateData();
            }
            self.dataObject = angular.copy(self.curruntDataObjectCopy);
            self.caCodeNotes = angular.copy(self.currunCaCodeNotesCopy);
            self.disabledLowerDataField = false;
            self.disabledUpperDataField = true;
            self.domain.templateNameDataEdited = false;
            self.domain.disabledNavigationBar = false;
            self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;
        });

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.DeleteCaCodeUpperData = true;
            self.deleteCaCodeData();
        });

        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.screenIsReadOnlyforBU = self.domain.screenIsViewOnly || !self.domain.selectedTemplateName || self.domain.selectedTemplateName.businessUnit != self.userData.businessUnit;
            let isAttachmentViewOnly = self.disabledLowerDataField || self.screenIsReadOnlyforBU;
            self.caCodeAttachSettings.isViewOnly = isAttachmentViewOnly;

            self.templateCaCodeGridData = self.domain.taskPlanTemplateNameData;
            self.curruntGridDataCopy = angular.copy(self.templateCaCodeGridData);
            self.caCodeAttachSettings.attachmentGrp = 0;
            self.caCodeNotes = "";
            if (self.templateCaCodeGridData && self.templateCaCodeGridData.length > 0) {
                self.selectedCaCodeIndex = 0;
                self.selectedCaCode = self.templateCaCodeGridData[self.selectedCaCodeIndex];
                let dataGrid = getGridInstance(self.caTaskPlanTemplateResultListGridContainer);
                dataGrid.selectRows(self.selectedCaCode, false);
                self.getCaCodeNotesData(self.selectedCaCode);
            }
            self.dataObject = self.domain.selectedTemplateName;
            self.dateModified = self.frmtDateToDate(self.dataObject.dateModified);
            self.domain.caCodeDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.caCodeDataEdited || self.domain.templateNameDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#caCodeDataWarningModal').modal('show');
            }
        });
        let isAttachmentViewOnly = self.disabledLowerDataField || self.screenIsReadOnlyforBU;
        self.caCodeAttachSettings = {
            "isViewOnly":          isAttachmentViewOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        self.setupAttachBars(self.caCodeAttachSettings);
        self.allAttachmentBarSettings = [ self.caCodeAttachSettings ];

        $scope.$on('tip:logout', () => {
            $log.info("caTaskPlanTemplateResult tip:logout");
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
            self.domain.addNewTemplate = false;
            self.addNewTemplate();
        }
    }

    addNewTemplate() {
        this.domain.templateNameDataEdited = true;
        this.domain.disabledNavigationBar = true;
        this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData);
        this.curruntDataObjectCopy = angular.copy(this.dataObject);
        this.currunCaCodeNotesCopy = angular.copy(this.caCodeNotes);
        this.templateCaCodeGridData = [];
        this.dataObject = {};
        this.caCodeNotes = "";
        this.caCodeAttachSettings.attachmentGrp = 0;
        this.caCodeAttachSettings.businessUnit = this.userData.businessUnit;
        this.disabledLowerDataField = true;
        this.disabledUpperDataField = false;
        this.dataObject.whoModified = this.userData.loginId;
        this.dataObject.businessUnit = this.userData.businessUnit;
        this.dateModified = new Date();
        this.dataObject.dateModified = this.dateToFrmtDate(this.dateModified);
        this.domain.taskPlanTemplateNameData = [];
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
            "caTaskPlanTemplateUppPk": this.dataObject.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.dataObject.templateUlsn,
            "templateName":            this.dataObject.templateName,
            "templateDesc":            this.dataObject.templateDesc,
            "businessUnit":            this.userData.businessUnit,
            "whoModified":             this.userData.loginId,
            "dateModified":            this.getCurrentDate(),
            "LastQueriedTemplateName": this.domain.lastQueried.templateName,
            "LastQueriedTemplateDesc": this.domain.lastQueried.templateDesc
        };
        this.dataService.saveCaTaskPlanUpperData(params)
            .then(data => {
                $log.info('saveTaskPlanUpperData: ', data);
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element('#caCodeDataWarningModal').modal('show');
                } else if (data.data.templateNameList) {
                    this.disabledLowerDataField = false;
                    this.disabledUpperDataField = true;
                    this.domain.disabledNavigationBar = false;
                    this.domain.templateNameDataEdited = false;
                    this.domain.addNewTemplate = false;
                    let found = false;
                    for (let i = 0; i < this.domain.templateNameList.length; i++) {
                        let row = this.domain.templateNameList[i];
                        if (row.templateName === this.dataObject.templateName && row.businessUnit === this.userData.businessUnit) {
                            for (let j = 0; j < data.data.templateNameList.length; j++) {
                                let savedRow = data.data.templateNameList[j];
                                if (savedRow.templateName === this.dataObject.templateName && savedRow.businessUnit === this.userData.businessUnit) {
                                    this.domain.templateNameList[i] = savedRow;
                                    this.dataObject = savedRow;
                                    this.domain.selectedTemplateName = savedRow;
                                    this.dateModified = this.frmtDateToDate(this.dataObject.dateModified);
                                    this.domain.selectedTemplateNameIndex = i;
                                    found = true;
                                    break;
                                }
                            }
                            break;
                        }
                    }
                    if (!found) {
                        for (let j = 0; j < data.data.templateNameList.length; j++) {
                            let savedRow = data.data.templateNameList[j];
                            if (savedRow.templateName === this.dataObject.templateName && savedRow.businessUnit === this.userData.businessUnit) {
                                this.domain.templateNameList.push(savedRow);
                                this.dataObject = savedRow;
                                this.domain.selectedTemplateName = savedRow;
                                this.dateModified = this.frmtDateToDate(this.dataObject.dateModified);
                                this.domain.selectedTemplateNameIndex = this.domain.templateNameList.length - 1;
                                break;
                            }
                        }
                    }
                }
            });
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        angular.element('#yesNoCaCodeWarningModal').modal('show');
        this.DeleteCaCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "caTaskPlanTemplateUppPk": this.domain.selectedTemplateName.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn,
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                this.domain.usingChildren
        };
        this.dataService.deleteCaTaskPlanUpperData(params).then(data => {
            for (let i = 0; i < this.domain.templateNameList.length; i++) {
                if (this.dataObject.templateName === this.domain.templateNameList[i].templateName) {
                    this.domain.templateNameList.splice(i, 1);
                    if (i === 0) {
                        this.domain.selectedTemplateNameIndex = 0;
                    } else {
                        this.domain.selectedTemplateNameIndex = i - 1;
                    }
                    if (this.domain.templateNameList.length > 0) {
                        this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
                        this.dataObject = this.domain.selectedTemplateName;
                        this.dateModified = this.frmtDateToDate(this.domain.selectedTemplateName.dateModified);
                        this.loadCaCodeTemplateData();
                    } else {
                        this.domain.selectedTemplateName = null;
                        this.dataObject = this.domain.selectedTemplateName;
                        this.dateModified = null;
                        this.domain.taskPlanTemplateNameData = [];
                        this.templateCaCodeGridData = [];
                        this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData );
                    }
                    this.domain.disabledNavigationBar = false;
                    break;
                }
            }
        });
        this.DeleteCaCodeUpperData = false;
    }

    loadCaCodeTemplateData() {
        if (this.domain.selectedTemplateName) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "templateUlsn": this.domain.selectedTemplateName.templateUlsn,
                "queryLbu":     this.domain.usingChildren
            };
            this.dataService.getCaTaskPlanTemplateNameData(params)
                .then(data => {
                    $log.info('getCaTaskPlanTemplateNameData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#caCodeDataWarningModal').modal('show');
                    } else {
                        this.domain.taskPlanTemplateNameData = data.data.taskPlanTemplateNameData;
                        this.templateCaCodeGridData = data.data.taskPlanTemplateNameData;
                        this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData );
                        getGridInstance(this.caTaskPlanTemplateResultListGridContainer).refresh();
                    }
                });
        } else {
            this.domain.taskPlanTemplateNameData = [];
            this.templateCaCodeGridData = [];
            this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData );
        }
    }

    addCaCodeData() {
        this.domain.caCodeDataEdited = true;
        this.templateNameNewRecord = true;
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "caTaskPlanTemplateLowPk": 0,
            "taskSequence":            this.findNextSequenceNumber(),
            "whoModified":             this.userData.loginId
            // preventPriorTaskEditSeq: "N",
            // taskPlanType: "B"
        };
        this.templateCaCodeGridData.push(params);
        this.selectedCaCodeIndex = this.templateCaCodeGridData.length - 1;
        this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
        this.newRec = this.selectedCaCodeIndex;
        let dataGrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedCaCodeIndex);
        this.caCodeNotes = "";
        this.caCodeAttachSettings.attachmentGrp = 0;
        this.caCodeAttachSettings.businessUnit = this.userData.businessUnit;
    }

    findNextSequenceNumber () {
        let newSequence = 0;
        if (this.templateCaCodeGridData && this.templateCaCodeGridData.length > 0) {
            let sequences = this.templateCaCodeGridData.map(ele =>  parseInt(ele.taskSequence));
            if ( sequences.length > 0 ) {
                newSequence = Math.max.apply( null, sequences );
            } else {
                newSequence = 0;
            }
        }
        return ++newSequence;
    }

    deleteCaCodeData() {
        if (this.DeleteCaCodeUpperData) {
            this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        } else {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        }
        angular.element('#yesNoCaCodeWarningModal').modal('show');
    }

    modelClickYes() {
        if (this.DeleteCaCodeUpperData) {
            this.deleteTaskPlanUpperData();
        } else {
            this.deleteCaCode();
        }
    }

    modelClickNo() {
        this.DeleteCaCodeUpperData = false;
    }

    deleteCaCode() {
        if ( this.selectedCaCode.caTaskPlanTemplateLowPk > 0) {
            let params = {
                "caTaskPlanTemplateLowPk": this.selectedCaCode.caTaskPlanTemplateLowPk,
                "templateUlsn":            this.domain.selectedTemplateName.templateUlsn,
                "businessUnit":            this.selectedCaCode.businessUnit
            };
            this.dataService.deleteCaCodeTemplateData(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#caCodeDataWarningModal').modal('show');
                } else {
                    this.handleDataDeletedData();
                    // this.templateCaCodeGridData.splice(this.selectedCaCodeIndex, 1);
                    // if (this.templateCaCodeGridData.length > 0) {
                    //     if (this.selectedCaCodeIndex == 0) {
                    //         this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
                    //     } else {
                    //         this.selectedCaCodeIndex--;
                    //         this.newRec = this.selectedCaCodeIndex;
                    //         this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
                    //     }
                    //     let dataGrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
                    //     dataGrid.selectRows(this.selectedCaCode, false);
                    // } else {
                    //     this.selectedCaCodeIndex = 0;
                    //     this.newRec = null;
                    //     this.selectedCaCode = null;
                    // }
                    // // this.templateCaCodeGridData = data.data.taskPlanTemplateNameData;
                    // // this.domain.taskPlanTemplateNameData = result.data.taskPlanTemplateNameData;
                    // // this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData);
                    // getGridInstance(this.caTaskPlanTemplateResultListGridContainer).refresh();
                }
            });
        } else {
            this.handleDataDeletedData();
        }
    }

    handleDataDeletedData() {
        this.templateCaCodeGridData.splice(this.selectedCaCodeIndex, 1);
        if (this.templateCaCodeGridData.length > 0) {
            if (this.selectedCaCodeIndex == 0) {
                this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
            } else {
                this.selectedCaCodeIndex--;
                this.newRec = this.selectedCaCodeIndex;
                this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
            }
            let dataGrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
            dataGrid.selectRows(this.selectedCaCode, false);
        } else {
            this.selectedCaCodeIndex = 0;
            this.newRec = null;
            this.selectedCaCode = null;
        }
        this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData);
        getGridInstance(this.caTaskPlanTemplateResultListGridContainer).refresh();
    }

    saveCaCodeData() {
        if (!this.isValidToSave()) {
            return;
        }

        saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
            let data = [];
            let param = {
                "caTaskPlanTemplateLowPk": this.selectedCaCode.caTaskPlanTemplateLowPk,
                "correctCode":             this.selectedCaCode.correctCode ? this.selectedCaCode.correctCode.toUpperCase() : null,
                "businessUnit":            this.selectedCaCode.businessUnit,
                "correctLongDesc":         this.selectedCaCode.correctLongDesc ? this.selectedCaCode.correctLongDesc : null,
                "assignTo":                this.selectedCaCode.assignTo ? this.selectedCaCode.assignTo : null,
                "templateName":            this.domain.selectedTemplateName.templateName,
                "templateLlsn":            this.selectedCaCode.templateLlsn ? this.selectedCaCode.templateLlsn : 0,
                "templateUlsn":            this.domain.selectedTemplateName.templateUlsn,
                "taskSequence":            this.selectedCaCode.taskSequence || this.findNextSequenceNumber(),
                "whoModified":             this.userData.loginId,
                "dateModified":            this.getCurrentDate(),
                "attachGrpTaskPlan":       this.selectedCaCode.attachGrpTaskPlan ? this.selectedCaCode.attachGrpTaskPlan : 0,
                "memoText":                this.selectedCaCode.memoText ? this.selectedCaCode.memoText : null,
                "textEdited":              this.selectedCaCode.textEdited ? true : false,
                "codeEdited":              this.selectedCaCode.codeEdited ? true : false,
            };
            data.push(param);
            if (!this.multiSelectCaCodeFindForm) {
                this.saveCaCodeTemplateData(data);
            }
        });
    }

    rowCancelChanges() {
        // if (this.templateNameNewRecord == true) {
        //     this.templateCaCodeGridData.splice(this.selectedCaCodeIndex, 1);
        //     if (this.templateCaCodeGridData.length > 0) {
        //         if (this.selectedCaCodeIndex == 0) {
        //             this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
        //         } else {
        //             this.selectedCaCodeIndex--;
        //             this.newRec = this.selectedCaCodeIndex;
        //             this.selectedCaCode = this.templateCaCodeGridData[this.selectedCaCodeIndex];
        //         }
        //         let dataGrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
        //         dataGrid.selectRows(this.selectedCaCode, false);
        //     }
        // } else {
        //     this.selectedCaCode = this.selectedCaCodeCopy;
        //     this.templateCaCodeGridData[this.selectedCaCodeIndex] = this.selectedCaCodeCopy;
        //     this.getCaCodeNotesData(this.selectedCaCode);
        // }
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            this.templateCaCodeGridData = angular.copy(this.curruntGridDataCopy);
            this.domain.taskPlanTemplateNameData = angular.copy(this.curruntGridDataCopy);
            this.domain.caCodeDataEdited = false;
            this.templateNameNewRecord = false;
        });
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.caTaskPlanTemplateResultService.getListGridColumns(this.vari[0], this.taskPlanTypeList);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.screenIsViewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedCaCodeIndex = 0;
                if (self.templateCaCodeGridData) {
                    self.selectedCaCode = self.templateCaCodeGridData[self.selectedCaCodeIndex];
                }
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.caCodeDataEdited == false && e.selectedRowsData[0]) {
                self.selectedCaCodeIndex = self.templateCaCodeGridData.indexOf(e.selectedRowsData[0]);
                self.selectedCaCode = self.templateCaCodeGridData[self.selectedCaCodeIndex];
                self.getCaCodeNotesData(self.templateCaCodeGridData[self.selectedCaCodeIndex]);
            } else {
                e.component.selectRowsByIndexes(self.selectedCaCodeIndex);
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
                e.component.columnOption("correctCode", "allowEditing", false);
                e.component.columnOption("taskSequence", "allowEditing", false);
                e.component.columnOption("assignTo", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("correctCode", "allowEditing", true);
                e.component.columnOption("taskSequence", "allowEditing", true);
                e.component.columnOption("assignTo", "allowEditing", true);
            }
            if (self.domain.caCodeDataEdited == false) {
                self.newRec = self.templateCaCodeGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedCaCodeCopy = angular.copy(self.selectedCaCode);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.templateCaCodeGridData.indexOf(e.data);
            if (self.domain.caCodeDataEdited == true && index != self.selectedCaCodeIndex) {
                e.cancel = true;
            }
            // if (e.data.caTaskPlanTemplateLowPk) {
            //     self.oldRecord.caTaskPlanTemplateLowPk = e.data.caTaskPlanTemplateLowPk;
            // }
            // self.gridDataCopyBeforeInserting = angular.copy(self.templateCaCodeGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'correctCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.correctCode) {
                            container.append(`${options.data.correctCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridCaCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.correctCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.codeEdited = true;
                                    self.domain.caCodeDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridCaCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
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
                                    options.data.assignTo = e.value;
                                    self.domain.caCodeDataEdited = true;
                                }
                            }).appendTo(cellElement);
                        if (options.data.businessUnit == self.userData.businessUnit && !self.screenIsReadOnlyforBU) {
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
            if (e.newData.correctCode && e.oldData.correctCode !== e.newData.correctCode) {
                e.newData.correctCode = e.newData.correctCode.toUpperCase();
                e.newData.codeEdited = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "correctCode") {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.correctCode = args.value ? args.value.toUpperCase() : null;
            //         e.row.data.codeEdited = true;
            //         self.domain.caCodeDataEdited = true;
            //     };
            // }

            if (e.dataField == "taskSequence") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.taskSequence = args.value ? args.value : 0;
                    self.domain.caCodeDataEdited = true;
                };
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caTaskPlanTemplateResultListGridContainer, self.caTaskPlanTemplateResultListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTaskPlanTemplateResultListGridContainer, self.caTaskPlanTemplateResultListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    //Find Form Start
    openCaCodeFindForm() {
        if (!this.domain.caCodeDataEdited) {
            angular.element('#caCodeQuery').modal('show');
            this.multiSelectCaCodeFindForm = true;
            openCaCodeFindForm(this, true);
        }
    }

    openGridCaCodeFindForm(index) {
        let datagrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
        if ((!this.domain.caCodeDataEdited || this.selectedCaCode == datagrid.getKeyByRowIndex(index) ) && this.dataObject && this.dataObject.businessUnit == this.userData.businessUnit) {
            this.domain.caCodeDataEdited = true;
            this.selectedCaCodeIndex = index;
            this.LocationGridkey = datagrid.getKeyByRowIndex(index);
            this.selectedCaCode = this.LocationGridkey;
            datagrid.selectRowsByIndexes(index);
            //this.gridDataCopyBeforeInserting = angular.copy(this.templateCaCodeGridData);
            // this.oldRecord = this.LocationGridkey;

            angular.element('#caCodeQuery').modal('show');
            this.multiSelectCaCodeFindForm = false;
            openCaCodeFindForm(this, false);
        }
    }

    caCodeFindFormGridClickOK(data) {
        angular.element('#caCodeQuery').modal('hide');
        if (!this.multiSelectCaCodeFindForm) {
            this.LocationGridkey.correctCode = data.correctCode;
            this.LocationGridkey.correctLongDesc = data.correctLongDesc;
            // this.LocationGridkey.taskSequence = 1;
            //            this.LocationGridkey.skillLevel = data.skillLevel;
            //            this.LocationGridkey.preventPriorTaskEditSeq = data.preventPriorTaskEditSeq;
            //            this.LocationGridkey.taskPlanType = data.taskPlanType;
            this.LocationGridkey.whoModified = data.whoModified;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.codeEdited = true;
            this.LocationGridkey.origBusinessUnit = data.businessUnit;
            this.selectedCaCode = this.LocationGridkey;
            this.domain.caCodeDataEdited = true;
            this.templateNameNewRecord = true;
        }
    }

    caCodeFindFormGridMutipleClickOK(data) {
        angular.element('#caCodeQuery').modal('hide');
        if (this.multiSelectCaCodeFindForm && this.isValidForMultipleInsert(data)) {
            this.saveCaCodeTemplateData(data, true);
        }
    }

    openPersonApprovalGroupModal(index) {
        let datagrid = getGridInstance(this.caTaskPlanTemplateResultListGridContainer);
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
                this.domain.caCodeDataEdited = true;
            } else if (selectedRow[0].loginId) {
                this.LocationGridkey.assignTo = selectedRow[0].loginId;
                this.domain.caCodeDataEdited = true;
            }
        }
    }

    //Find Form End

    saveCaCodeTemplateData(data, codeEdited) {
        this.newRec = this.selectedCaCodeIndex;

        let params = {
            "taskPlanTemplateLowerData": [],
            "templateName":              null,
            "businessUnit":              this.userData.businessUnit
        };
        let nextSeqNum = this.findNextSequenceNumber();
        for (var i = 0; i < data.length; i++) {
            // var exists = false;
            // for (var j = 0; j < this.templateCaCodeGridData.length; j++) {
            //     exists = false;

            //     if (!this.multiSelectCaCodeFindForm && this.gridDataCopyBeforeInserting[j].correctCode && (this.gridDataCopyBeforeInserting[j].correctCode == data[i].correctCode)) {
            //         exists = true;
            //         break;
            //     } else if (this.templateCaCodeGridData[j].correctCode == data[i].correctCode) {
            //         exists = true;
            //         break;
            //     }

            // }
            // if (!exists) {
            var taskPlanCaCodeTemplateLower = {
                "caTaskPlanTemplateLowPk": data[i].caTaskPlanTemplateLowPk ? data[i].caTaskPlanTemplateLowPk : 0,
                "templateName":            this.domain.selectedTemplateName.templateName,
                "templateLlsn":            data[i].templateLlsn ? data[i].templateLlsn : 0,
                "templateUlsn":            this.domain.selectedTemplateName.templateUlsn,
                "correctCode":             data[i].correctCode,
                "correctLongDesc":         data[i].correctLongDesc,
                "taskSequence":            data[i].taskSequence || nextSeqNum,
                // "preventPriorTaskEditSeq": "N",
                // "taskPlanType": "B",
                "whoModified":             this.userData.loginId,
                "dateModified":            this.getCurrentDate(),
                "businessUnit":            this.userData.businessUnit,
                "assignTo":                data[i].assignTo,
                "attachGrpTaskPlan":       data[i].attachGrpTaskPlan,
                "memoText":                data[i].memoText,
                "textEdited":              data[i].textEdited,
                "codeEdited":              codeEdited ? codeEdited : data[i].codeEdited
            };
            params.taskPlanTemplateLowerData.push(taskPlanCaCodeTemplateLower);
            // if (this.oldRecord) {
            //     params.oldRecordKey = this.oldRecord.caTaskPlanTemplateLowPk ? this.oldRecord.caTaskPlanTemplateLowPk : 0;
            // }
            // } else {
            //     if (data[i].caTaskPlanTemplateLowPk == 0) {
            //         this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
            //         angular.element('#caCodeDataWarningModal').modal('show');
            //         this.domain.caCodeDataEdited = true;
            //         this.templateNameNewRecord = true;

            //     } else {
            //         this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST
            //         angular.element('#caCodeDataWarningModal').modal('show');
            //     }

            // }
            nextSeqNum++;
        }
        params.templateUlsn = this.domain.selectedTemplateName.templateUlsn;
        params.businessUnit = this.domain.selectedTemplateName.businessUnit;
        params.queryLbu = this.domain.usingChildren;
        // if (!exists) {
        this.dataService.saveCaTaskPlanCaCodeTemplate(params).then(result => {
            if (result.data.message) {
                this.warningMessage = this.vari[0][result.data.message] ? this.vari[0][result.data.message] : result.data.message;
                angular.element('#caCodeDataWarningModal').modal('show');
            } else {
                if (this.multiSelectCaCodeFindForm) {
                    // this.domain.caCodeDataEdited = false;
                    // this.templateNameNewRecord = false;
                    this.multiSelectCaCodeFindForm = false;
                }
                this.domain.caCodeDataEdited = false;
                this.templateNameNewRecord = false;
                this.templateCaCodeGridData = result.data.taskPlanTemplateNameData;
                this.domain.taskPlanTemplateNameData = result.data.taskPlanTemplateNameData;
                this.curruntGridDataCopy = angular.copy(this.templateCaCodeGridData);
                getGridInstance(this.caTaskPlanTemplateResultListGridContainer).refresh();
            }
        });
        // }
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getCaCodeNotesData(data) {
        if (data) {
            this.caCodeAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
            this.caCodeAttachSettings.businessUnit = data.businessUnit;
            this.caCodeNotes = data.memoText;
        } else {
            this.caCodeAttachSettings.attachmentGrp = 0;
            this.caCodeNotes = '';
        }
        this.currunCaCodeNotesCopy = angular.copy(this.caCodeNotes);
    }

    updateText() {
        if (this.domain.caCodeDataEdited == false) {
            this.selectedCaCodeCopy = angular.copy(this.selectedCaCode);
        }
        this.selectedCaCode.memoText = this.caCodeNotes;
        this.selectedCaCode.textEdited = true;
        this.domain.caCodeDataEdited = true;
        $log.info('this.selectedCaCode.memoText', this.selectedCaCode.memoText);
    }

    saveAttachments(grp) {
        if (this.domain.caCodeDataEdited == false) {
            this.selectedCaCodeCopy = angular.copy(this.selectedCaCode);
        }
        this.selectedCaCode.attachGrpTaskPlan = grp;
        this.domain.caCodeDataEdited = true;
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
        editorConfig.readOnly = 'vm.disabledLowerDataField || !vm.dataObject || vm.dataObject.businessUnit != vm.userData.businessUnit || vm.screenIsReadOnlyforBU';
        editorConfig.bindingOptions = {
            "value":    'vm.caCodeNotes',
            "readOnly": 'vm.disabledLowerDataField || !vm.dataObject || vm.dataObject.businessUnit != vm.userData.businessUnit || vm.screenIsReadOnlyforBU',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isValidToSave() {
        if (this.isNullOrEmptyString(this.selectedCaCode.correctCode)) {
            this.warningMessage = this.vari[0].ENTER_VALID_CORRECTIVE_ACTION_CODE;
            angular.element('#caCodeDataWarningModal').modal('show');
            return false;
        }

        // if (this.templateCaCodeGridData.map(item => {
        //     return item.correctCode;
        // }).indexOf(this.selectedCaCode.correctCode) != this.templateCaCodeGridData.map(item => {
        //     return item.correctCode;
        // }).lastIndexOf(this.selectedCaCode.correctCode)) {
        //     this.warningMessage = this.vari[0].DUPLICATE_CORRECTIVE_ACTION_CODE_EXIST;
        //     angular.element('#caCodeDataWarningModal').modal('show');
        //     return false;
        // }

        return true;
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        // let exist = relationList.some(item => this.templateCaCodeGridData.some(item2 => item2.correctCode == item.correctCode));
        // if (exist) {
        //     this.warningMessage = this.vari[0].DUPLICATE_CORRECTIVE_ACTION_CODE_EXIST;
        //     angular.element('#caCodeDataWarningModal').modal('show');
        //     return false;
        // }

        return true;
    }
}

export default caTaskPlanTemplateResultController;
