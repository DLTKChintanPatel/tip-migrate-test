// LINT_TAG B41A9440FB5D971C489029CE032B0708CCBDF75F18F9F9F2E5AA4B452014AAA
'use strict';
import $log from 'hlog';
import programToProjectRelationController from '../programToProjectRelation.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class programToProjectRelationProjectCodeController extends programToProjectRelationController {
    constructor(programToProjectRelationProjectCodeService, dataService, $state, programtoprojectrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('programToProjectRelationProjectCode', dataService, programtoprojectrelationdomain, programToProjectRelationProjectCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = programtoprojectrelationdomain;
        this.programToProjectRelationProjectCodeService = programToProjectRelationProjectCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.programToProjectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.programProjectData && this.domain.programProjectData.length > 0) {
            this.programToProjectRelationGridData = this.domain.programProjectData;
        } else if (this.domain.selectedProgram) {
            this.loadProgramToProjectData();
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLocationFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.programToProjectRelationGridData = self.domain.programProjectData;
            if (self.programToProjectRelationGridData && self.programToProjectRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.programToProjectRelationGridData[self.selectedRelationIndex];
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
                angular.element('#programToProjectRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("programToProjectRelationProjectCode tip:logout");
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

    loadProgramToProjectData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProgram.businessUnit : this.userData.businessUnit,
            "programCode":  this.domain.selectedProgram.programCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProgramProjectData(params)
            .then(data => {
                $log.info('programProjectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#programToProjectRelWarningModal').modal('show');
                } else {
                    if (data.data.programProjectData) {
                        this.domain.programProjectData = data.data.programProjectData;
                    } else {
                        this.domain.programProjectData = [];
                    }
                    this.programToProjectRelationGridData = this.domain.programProjectData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addProjectCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":     this.userData.businessUnit,
            "businessUnit":         this.userData.businessUnit,
            "gprogramProjectRelPk": 0
        };
        this.programToProjectRelationGridData.push(params);
        this.selectedRelationIndex = this.programToProjectRelationGridData.length - 1;
        this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteProjectCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoProjectRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gprogramProjectRelPk": this.selectedRelation.gprogramProjectRelPk,
            "programCode":          this.domain.selectedProgram.programCode,
            "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProgram.businessUnit : this.userData.businessUnit,
            "queryLbu":             this.domain.usingChildren,
        };
        this.dataService.deleteProgramToProjectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#programToProjectRelWarningModal').modal('show');
            } else {
                this.programToProjectRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.programToProjectRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.programToProjectRelationGridData = data.data.programProjectData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveProjectDataRelation() {
        let data = [];
        let param = {
            "gprogramProjectRelPk": 0,
            "project":              this.selectedRelation.project ? this.selectedRelation.project.toUpperCase() : null,
            "businessUnit":         this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLocationFindForm) {
            this.saveProgramToProjectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.programToProjectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToProjectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.programToProjectRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToProjectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    disableDelete() {
        return (!this.domain.selectedProgram || this.relationDataEdited == true  || this.domain.screenIsViewOnly || this.disableDeleteButton);
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.programToProjectRelationProjectCodeService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.programToProjectRelationGridData || this.programToProjectRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.programToProjectRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("project", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("project", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.programToProjectRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.programToProjectRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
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
            if (self.relationDataEdited == false) {
                self.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("project", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("project", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.programToProjectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.programToProjectRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gprogramProjectRelPk = e.data.gprogramProjectRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.programToProjectRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'project') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.project) {
                            container.append(`${options.data.project} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProjectFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.project,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                    self.domain.recordEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridProjectFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_PROJECT_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "project") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.project = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridProjectFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.programToProjectRelationGridData);
        this.oldRecord = this.LocationGridkey;

        let findFormParams = {};

        this.multiSelectLocationFindForm = false;
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams, false);
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        let findFormParams = {};

        this.multiSelectLocationFindForm = true;
        openProjectFindForm(this, findFormParams, true);
    }

    projectFindFormGridClickOK(data) {
        angular.element('#projectQuery').modal('hide');
        if (this.multiSelectLocationFindForm) {
            this.saveProgramToProjectRel(data);
        } else {
            this.LocationGridkey.project = data[0].project;
            this.LocationGridkey.priority = data[0].priorityRating;
            this.LocationGridkey.projectDesc = data[0].projectDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.domain.recordEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveProgramToProjectRel(data) {
        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gProgramProjectRel": [],
            "programCode":        null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].project) {
                exists = false;
                for (var j = 0; j < this.programToProjectRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLocationFindForm && this.gridDataCopyBeforeInserting[j].project && (this.gridDataCopyBeforeInserting[j].project == data[i].project)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLocationFindForm && this.programToProjectRelationGridData[j].project == data[i].project) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ContractLocationRel = {
                        "gprogramProjectRelPk": 0,
                        "programCode":          this.domain.selectedProgram.programCode,
                        "project":              data[i].project,
                        "whoModified":          this.userData.loginId,
                        "dateModified":         this.getCurrentDate(),
                        "businessUnit":         this.userData.businessUnit,
                        "origBusinessUnit":     data[i].businessUnit,
                    };
                    params.gProgramProjectRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gprogramProjectRelPk ? this.oldRecord.gprogramProjectRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_TO_PROJECT_REL_EXIST;
                    angular.element('#programToProjectRelWarningModal').modal('show');
                    if (data[i].gprogramProjectRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectLocationFindForm = false;
                    }
                }
                params.programCode = this.domain.selectedProgram.programCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROJECT_CODE;
                angular.element('#programToProjectRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProgram.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveProgramToProjectCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_PROJECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PROJECT_CODE;
                        angular.element('#programToProjectRelWarningModal').modal('show');
                        if (this.oldRecord.gprogramProjectRelPk != 0) {
                            this.loadProgramToProjectData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#programToProjectRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectLocationFindForm) {
                        this.relationDataEdited = false;
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectLocationFindForm = false;
                    }
                    this.programToProjectRelationGridData = result.data.programProjectData;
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
}

export default programToProjectRelationProjectCodeController;
