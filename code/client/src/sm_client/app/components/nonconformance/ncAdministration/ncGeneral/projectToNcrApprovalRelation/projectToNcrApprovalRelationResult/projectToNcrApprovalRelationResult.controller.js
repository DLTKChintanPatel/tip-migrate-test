// LINT_TAG F4704F22D1D84D8B1BF482175285B4FF8711B775A0EF21AFC51A26A4C5A00436
'use strict';
import $log from 'hlog';
import projectToNcrApprovalRelationController from '../projectToNcrApprovalRelation.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class projectToNcrApprovalRelationResultController extends projectToNcrApprovalRelationController {
    constructor(projectToNcrApprovalRelationResultService, dataService, $state, projecttoncrapprovalrelationdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('projectToNcrApprovalRelationResult', dataService, projecttoncrapprovalrelationdomain, projectToNcrApprovalRelationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.domain = projecttoncrapprovalrelationdomain;
        this.projectToNcrApprovalRelationResultService = projectToNcrApprovalRelationResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;

        this.projectToNcrApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        // TWJ- 360
        // if (this.domain.projectNcrApprovalData && this.domain.projectNcrApprovalData.length > 0) {
        //     this.projectToNcrApprovalRelationGridData = this.domain.projectNcrApprovalData;
        // } else
        if (this.domain.selectedProject) {
            this.loadProjectToNcrApprovalData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLoginIdFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROJECT_CHANGED', function (event, arg) {
            self.projectToNcrApprovalRelationGridData = self.domain.projectNcrApprovalData;
            if (self.projectToNcrApprovalRelationGridData && self.projectToNcrApprovalRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#projectToNcrApprovalRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("projectToNcrApprovalRelationResult tip:logout");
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

    loadProjectToNcrApprovalData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit,
            "project":      this.domain.selectedProject.project,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProjectNcrApprovalData(params)
            .then(data => {
                $log.info('projectNcrApprovalData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#projectToNcrApprovalRelWarningModal').modal('show');
                } else {
                    if (data.data.projectNcrApprovalData) {
                        this.domain.projectNcrApprovalData = data.data.projectNcrApprovalData;
                    } else {
                        this.domain.projectNcrApprovalData = [];
                    }
                    this.projectToNcrApprovalRelationGridData = this.domain.projectNcrApprovalData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "ncProLogPk":       0
        };
        this.projectToNcrApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.projectToNcrApprovalRelationGridData.length - 1;
        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoNcrApprovalRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "ncProLogPk":   this.selectedRelation.ncProLogPk,
            "ncProject":    this.domain.selectedProject.project,
            "queryLbu":     this.domain.usingChildren,
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit,

        };
        this.dataService.deleteProjectToNcrApprovalCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#projectToNcrApprovalRelWarningModal').modal('show');
            } else {
                this.projectToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.projectToNcrApprovalRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.projectToNcrApprovalRelationGridData = data.data.projectNcrApprovalData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLoginIdRelation() {
        let data = [];
        let param = {
            "ncProLogPk":   this.selectedRelation.ncProLogPk,
            "loginid":      this.selectedRelation.loginid ? this.selectedRelation.loginid : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLoginIdFindForm) {
            this.saveProjectToNcrApprovalRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.projectToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.projectToNcrApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.projectToNcrApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.projectToNcrApprovalRelationResultService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.projectToNcrApprovalRelationGridData && self.projectToNcrApprovalRelationGridData.length > 0) {
                if (keys.length == 0 && !self.newRec) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes(self.newRec);
                }
            } else {
                self.selectedRelation = null;
                self.disableDeleteButton = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.projectToNcrApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.projectToNcrApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!(e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.projectToNcrApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            if (!self.relationDataEdited) {
                self.selectedRelationCopy = angular.copy(self.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.projectToNcrApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProLogPk = e.data.ncProLogPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.projectToNcrApprovalRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "maxLength": 8,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toLowerCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "loginid" && e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.loginid = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.projectToNcrApprovalRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLoginIdFindForm = false;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');

        this.multiSelectLoginIdFindForm = true;
        openLoginIdFindForm(this, true);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.multiSelectLoginIdFindForm) {
            this.saveProjectToNcrApprovalRel(data);
        } else {
            this.LocationGridkey.loginid = data[0].loginId;
            this.LocationGridkey.firstname = data[0].firstName;
            this.LocationGridkey.lastname = data[0].lastName;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateRevised = this.getCurrentDate();
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }
    //Find Form End

    saveProjectToNcrApprovalRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "ncProjectToLoginRel": [],
            "ncProject":           null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].loginId ? data[i].loginId : data[i].loginid) {
                exists = false;
                let loginId = data[i].loginId ? data[i].loginId : data[i].loginid;
                for (var j = 0; j < this.projectToNcrApprovalRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLoginIdFindForm && this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == loginId)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLoginIdFindForm && this.projectToNcrApprovalRelationGridData[j].loginid == loginId) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ProjectNcrApprovalRel = {
                        "ncProLogPk":       data[i].ncProLogPk ? data[i].ncProLogPk : 0,
                        "ncProject":        this.domain.selectedProject.project,
                        "loginid":          loginId,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": this.userData.businessUnit,
                    };
                    params.ncProjectToLoginRel.push(ProjectNcrApprovalRel);
                    params.oldRecordKey = this.oldRecord.ncProLogPk ? this.oldRecord.ncProLogPk : 0;
                } else {
                    let warningMessage = this.getVariMessage("DUPLICATE_PROJECT_TO_LOGIN_ID_REL_EXIST");
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                        });
                    if (data[i].ncProLogPk != 0) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    break;
                }
                params.ncProject = this.domain.selectedProject.project;
            } else {
                exists = true;
                let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                    });
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProject.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveProjectToNcrApprovalCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_LOGIN_ID") {
                        let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                            });
                    } else {
                        let warningMessage = this.getVariMessage(result.data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                            });
                    }
                } else {
                    if (this.multiSelectLoginIdFindForm) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.projectToNcrApprovalRelationGridData = result.data.projectNcrApprovalData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default projectToNcrApprovalRelationResultController;