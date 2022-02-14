// LINT_TAG C83091CC8086A9AD62E33DA1BFEE38B0B293CDFF8060F82845434B0E2725815F
'use strict';
import $log from 'hlog';
import projectToProgramRelationController from '../projectToProgramRelation.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import lodash from 'lodash';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class projectToProgramRelationProgramCodeController extends projectToProgramRelationController {
    constructor(projectToProgramRelationProgramCodeService, dataService, $state, projecttoprogramrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('projectToProgramRelationProgramCode', dataService, projecttoprogramrelationdomain, projectToProgramRelationProgramCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = projecttoprogramrelationdomain;
        this.projectToProgramRelationProgramCodeService = projectToProgramRelationProgramCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.projectToProgramRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = this.enums.MD_PROJECT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs();
        this.getProgramCodeList();

        if (this.domain.projectProgramData && this.domain.projectProgramData.length > 0 && this.domain.selectedProject.project == this.domain.projectProgramData[0].project) {
            this.projectToProgramRelationGridData = this.domain.projectProgramData;
        } else if (this.domain.selectedProject) {
            this.loadProjectToProgramData();
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectProgramFindForm = false;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROJECT_CHANGED', function (event, arg) {
            self.projectToProgramRelationGridData = self.domain.projectProgramData;
            if (self.projectToProgramRelationGridData && self.projectToProgramRelationGridData.length > 0) {
                self.selectedRelation = self.projectToProgramRelationGridData[0];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
            self.domain.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#projectToProgramRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("projectToProgramRelationProgramCode tip:logout");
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
    }

    loadProjectToProgramData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit,
            "project":      this.domain.selectedProject.project,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProjectProgramData(params)
            .then(data => {
                $log.info('projectProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#projectToProgramRelWarningModal').modal('show');
                } else {
                    if (data.data.projectProgramData) {
                        this.domain.projectProgramData = data.data.projectProgramData;
                    } else {
                        this.domain.projectProgramData = [];
                    }
                    this.projectToProgramRelationGridData = this.domain.projectProgramData;
                    this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addProgramCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":     this.userData.businessUnit,
            "businessUnit":         this.userData.businessUnit,
            "gprojectProgramRelPk": 0
        };
        this.projectToProgramRelationGridData.push(params);
        this.selectedRelation = params;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.selectedRelation, false);
    }

    deleteProgramCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoProgramRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gprojectProgramRelPk": this.selectedRelation.gprojectProgramRelPk,
            "project":              this.domain.selectedProject.project,
            "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit,
            "queryLbu":             this.domain.usingChildren,
        };
        this.dataService.deleteProjectToProgramCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#projectToProgramRelWarningModal').modal('show');
            } else {
                this.projectToProgramRelationGridData = data.data.projectProgramData;
                this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data = [];
        let param = {
            "gprojectProgramRelPk": 0,
            "programCode":          this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit":         this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveProjectToProgramRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.projectToProgramRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.projectToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.projectToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.projectToProgramRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.projectToProgramRelationProgramCodeService.getListGridColumns(this.vari[0], this.userData);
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
            let dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            let lastSelectedRow = self.selectedRelation;
            if (!this.projectToProgramRelationGridData || this.projectToProgramRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows(self.selectedRelation, false);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("operationCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.relationDataEdited == false) {
                    self.selectedRelation = e.data;
                }
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                if ((self.selectedRelation.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                let idx = self.projectToProgramRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(idx);
                self.selectedRelationCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            e.editorOptions.onKeyDown = (f) => {
                if (e.dataField == "programCode") {
                    if (f.jQueryEvent.keyCode == 13 || f.jQueryEvent.keyCode == 9) {
                        $log.info('onKeyDown', f);
                        let programCode = f.event.target.value.toUpperCase();
                        let programObj = self.programCodeList.find(item => {
                            if (item.programCode === programCode) {
                                return item;
                            }
                        });
                        if (programObj) {
                            self.selectedRelation.programCode = programObj.programCode;
                            self.selectedRelation.programDesc = programObj.programDesc;
                            self.selectedRelation.whoModified = this.userData.loginId;
                            self.selectedRelation.dataModified = new Date();
                            self.selectedRelation.origBusinessUnit = programObj.businessUnit;
                        } else {
                            self.selectedRelation.programDesc = '';
                        }
                        e.component.refresh();
                    }
                }
            };

            e.editorOptions.onValueChanged = function (args) {
                $log.info('onValueChanged', args);
                if (e.dataField == "programCode") {
                    let programCode = f.event.target.value.toUpperCase();
                    let programObj = self.programCodeList.find(item => {
                        if (item.programCode === programCode) {
                            return item;
                        }
                    });
                    if (programObj) {
                        self.selectedRelation.programCode = programObj.programCode;
                        self.selectedRelation.programDesc = programObj.programDesc;
                        self.selectedRelation.whoModified = this.userData.loginId;
                        self.selectedRelation.dataModified = new Date();
                        self.selectedRelation.origBusinessUnit = programObj.businessUnit;
                    } else {
                        self.selectedRelation.programDesc = '';
                    }
                    e.component.refresh();
                }
            };
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            //var index = self.projectToProgramRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.selectedRelation) {
                e.cancel = true;
            } else {
                self.selectedRelation = e.data;
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.oldRecord.gprojectProgramRelPk = e.data.gprojectProgramRelPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.projectToProgramRelationGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'programCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.programCode) {
                            container.append(`${options.data.programCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProgramFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.programCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    let programCode = e.value ? e.value.toUpperCase() : '';
                                    options.setValue(programCode);
                                    let programObj = self.programCodeList.find(item => {
                                        if (item.programCode === programCode) {
                                            return item;
                                        }
                                    });
                                    if (programObj) {
                                        options.data.programCode = programObj.programCode;
                                        options.data.programDesc = programObj.programDesc;
                                        options.data.whoModified = self.userData.loginId;
                                        options.data.dataModified = new Date();
                                        options.data.origBusinessUnit = programObj.businessUnit;
                                    } else {
                                        options.data.programDesc = '';
                                    }
                                    self.relationDataEdited = true;
                                    self.domain.recordEdited = true;
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                        let programCode = lodash.get(e, 'event.target.value');
                                        options.setValue(programCode ? programCode.toUpperCase() : null);

                                        let programObj = self.programCodeList.find(item => {
                                            if (item.programCode === programCode) {
                                                return item;
                                            }
                                        });
                                        if (programObj) {
                                            options.data.programCode = programObj.programCode;
                                            options.data.programDesc = programObj.programDesc;
                                            options.data.whoModified = self.userData.loginId;
                                            options.data.dataModified = new Date();
                                            options.data.origBusinessUnit = programObj.businessUnit;
                                        } else {
                                            options.data.programDesc = '';
                                        }
                                        self.relationDataEdited = true;
                                        self.domain.recordEdited = true;
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridProgramFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_PROGRAM_CODE
                        },
                    ];
                }
            });
        };
        return gridConfig;
    }

    //Find Form Start
    openGridProgramFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.ProgramGridkey = datagrid.getKeyByRowIndex(index);
        if (this.relationDataEdited && this.ProgramGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.projectToProgramRelationGridData);
        this.oldRecord = this.ProgramGridkey;

        let findFormParams = {};

        this.multiSelectProgramFindForm = false;
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams, false);
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        let findFormParams = {};

        this.multiSelectProgramFindForm = true;
        openProgramFindForm(this, findFormParams, true);
    }

    programFindFormGridClickOK(data) {
        angular.element('#programQuery').modal('hide');
        if (this.multiSelectProgramFindForm) {
            this.saveProjectToProgramRel(data);
        } else {
            this.ProgramGridkey.programCode = data[0].programCode;
            this.ProgramGridkey.programDesc = data[0].programDesc;
            this.ProgramGridkey.whoModified = this.userData.loginId;
            this.ProgramGridkey.dateRevised = this.getCurrentDate();
            this.ProgramGridkey.businessUnit = this.userData.businessUnit;
            this.ProgramGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.domain.recordEdited = true;
        }
    }
    //Find Form End

    saveProjectToProgramRel(data) {
        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;

        let params = {
            "gProjectProgramRel": [],
            "project":            null
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].programCode) {
                for (let j = 0; j < this.projectToProgramRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting[j].programCode && (this.gridDataCopyBeforeInserting[j].programCode == data[i].programCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.projectToProgramRelationGridData[j].programCode == data[i].programCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ProjectProgramRel = {
                        "gprojectProgramRelPk": 0,
                        "project":              this.domain.selectedProject.project,
                        "programCode":          data[i].programCode,
                        "whoModified":          this.userData.loginId,
                        "dateModified":         this.getCurrentDate(),
                        "businessUnit":         this.userData.businessUnit,
                        "origBusinessUnit":     data[i].businessUnit,
                    };
                    params.gProjectProgramRel.push(ProjectProgramRel);
                    params.oldRecordKey = this.oldRecord.gprojectProgramRelPk ? this.oldRecord.gprojectProgramRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PROJECT_TO_PROGRAM_REL_EXIST;
                    angular.element('#projectToProgramRelWarningModal').modal('show');
                    if (data[i].gprojectProgramRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
                }
                params.project = this.domain.selectedProject.project;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                angular.element('#projectToProgramRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveProjectToProgramCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                        angular.element('#projectToProgramRelWarningModal').modal('show');
                        if (this.oldRecord.gprojectProgramRelPk != 0) {
                            this.loadProjectToProgramData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#projectToProgramRelWarningModal').modal('show');
                    }
                    this.setParamOnError();
                } else {
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.projectToProgramRelationGridData = result.data.projectProgramData;
                    this.selectedRelation = this.projectToProgramRelationGridData[0] ? this.projectToProgramRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getProgramCodeList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getProgramCodeList(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.programCodeList = data.data.programCodes;
            }
        });
    }
}

export default projectToProgramRelationProgramCodeController;
