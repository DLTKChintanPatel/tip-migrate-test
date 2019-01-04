// LINT_TAG 99035E06A3EEE1C1A61AD07FBC3715C353EEB1F7DB6CB0A4D28517EEEA7D3EA1
'use strict';
import $log from 'hlog';
import projectToProgramRelationController from '../projectToProgramRelation.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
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
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.projectProgramData && this.domain.projectProgramData.length > 0) {
            this.projectToProgramRelationGridData = this.domain.projectProgramData;
        } else if (this.domain.selectedProject) {
            this.loadProjectToProgramData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectProgramFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('PROJECT_CHANGED', function (event, arg) {
            self.projectToProgramRelationGridData = self.domain.projectProgramData;
            if (self.projectToProgramRelationGridData && self.projectToProgramRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.projectToProgramRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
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
            businessUnit: this.userData.businessUnit,
            project: this.domain.selectedProject.project,
        }
        this.dataService.getProjectProgramData(params)
            .then(data => {
                $log.info('projectProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#projectToProgramRelWarningModal').modal('show');
                }
                else {
                    if (data.data.projectProgramData) {
                        this.domain.projectProgramData = data.data.projectProgramData;
                    } else {
                        this.domain.projectProgramData = [];
                    }
                    this.projectToProgramRelationGridData = this.domain.projectProgramData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addProgramCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            origBusinessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit,
            gprojectProgramRelPk: 0
        }
        this.projectToProgramRelationGridData.push(params);
        this.selectedRelationIndex = this.projectToProgramRelationGridData.length - 1;
        this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteProgramCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoProgramRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gprojectProgramRelPk": this.selectedRelation.gprojectProgramRelPk,
            "project": this.domain.selectedProject.project
        };
        this.dataService.deleteProjectToProgramCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#projectToProgramRelWarningModal').modal('show');
            } else {
                this.projectToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.projectToProgramRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.projectToProgramRelationGridData = data.data.projectProgramData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data = [];
        let param = {
            "gprojectProgramRelPk": 0,
            "programCode": this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveProjectToProgramRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.projectToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.projectToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.projectToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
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
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.projectToProgramRelationProgramCodeService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.projectToProgramRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.projectToProgramRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.projectToProgramRelationGridData[self.selectedRelationIndex];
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
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.projectToProgramRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.projectToProgramRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gprojectProgramRelPk = e.data.gprojectProgramRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.projectToProgramRelationGridData);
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
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProgramFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_PROGRAM_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "programCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.programCode = args.value;
                    self.relationDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    //Find Form Start
    openGridProgramFindForm(index) {

        let datagrid = getGridInstance(this.gridListContainer);
        this.ProgramGridkey = datagrid.getKeyByRowIndex(index);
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
            this.ProgramGridkey.businessUnit = data[0].businessUnit;
            this.ProgramGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }

    }
    //Find Form End

    saveProjectToProgramRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gProjectProgramRel": [],
            "project": null
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].programCode){
                var exists = false;
                for (var j = 0; j < this.projectToProgramRelationGridData.length; j++) {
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
                        "project": this.domain.selectedProject.project,
                        "programCode": data[i].programCode,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gProjectProgramRel.push(ProjectProgramRel);
                    params.oldRecordKey = this.oldRecord.gprojectProgramRelPk ? this.oldRecord.gprojectProgramRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PROJECT_TO_PROGRAM_REL_EXIST
                    angular.element('#projectToProgramRelWarningModal').modal('show');
                    if (data[i].gprojectProgramRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
    
                }
                params.project = this.domain.selectedProject.project;
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                angular.element('#projectToProgramRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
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

                } else {
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.projectToProgramRelationGridData = result.data.projectProgramData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError(){
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

}

export default projectToProgramRelationProgramCodeController;