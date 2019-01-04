// LINT_TAG 5531D8D94E444CFD1548624640F4A824AD7968946904A535EC043C594BEAA15F
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class dmDepartmentToApprovalRelationFormViewController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationFormViewService, dataService, $state, dmdepartmenttoapprovalrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('dmDepartmentToApprovalRelationFormView', dataService, dmdepartmenttoapprovalrelationdomain, dmDepartmentToApprovalRelationFormViewService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = dmdepartmenttoapprovalrelationdomain;
        this.dmDepartmentToApprovalRelationFormViewService = dmDepartmentToApprovalRelationFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.screenIsViewOnly = false;
        this.dmDepartmentToApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.programCodeNcrApprovalData && this.domain.programCodeNcrApprovalData.length > 0) {
            this.dmDepartmentToApprovalRelationGridData = this.domain.programCodeNcrApprovalData;
        } else if (this.domain.selectedProgram) {
            this.loadProgramToNcrApprovalData();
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
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.dmDepartmentToApprovalRelationGridData = self.domain.programCodeNcrApprovalData;
            if (self.dmDepartmentToApprovalRelationGridData && self.dmDepartmentToApprovalRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.dmDepartmentToApprovalRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmDepartmentToApprovalRelationFormView tip:logout");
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

    loadProgramToNcrApprovalData() {
        // let params = {
        //     businessUnit: this.userData.businessUnit,
        //     programCode: this.domain.selectedProgram.programCode,
        // }
        // this.dataService.getProgramNcrApprovalData(params)
        //     .then(data => {
        //         $log.info('programNcrApprovalData: ', data);
        //         if (data.data.message) {
        //             this.warningMessage = data.data.message;
        //             angular.element('#programToNcrApprovalRelWarningModal').modal('show');
        //         }
        //         else {
        //             if (data.data.programNcrApprovalData) {
        //                 this.domain.programCodeNcrApprovalData = data.data.programNcrApprovalData;
        //             } else {
        //                 this.domain.programCodeNcrApprovalData = [];
        //             }
        //             this.dmDepartmentToApprovalRelationGridData = this.domain.programCodeNcrApprovalData;
        //             getGridInstance(this.gridListContainer).refresh();
        //         }
        //     });
        this.dmDepartmentToApprovalRelationGridData = angular.copy(this.domain.selectedProgram.gDepartmentToAprovalsList);
        this.domain.selectedProgram.deptNumber = this.domain.selectedProgram.deptNumber;
        this.domain.selectedProgram.departcode = this.domain.selectedProgram.deptCode;
        this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            businessUnit: this.userData.businessUnit,
            deptNumber: this.domain.selectedProgram.programCode
        }
        this.dmDepartmentToApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.dmDepartmentToApprovalRelationGridData.length - 1;
        this.selectedRelation = this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoNcrApprovalRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = angular.copy(this.selectedRelation);
        this.dataService.deleteGDeptToApprovalRecord(params).then(data => {
            if (!data.data.success) {
                this.warningMessage = data.data.message;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            } else {
                this.dmDepartmentToApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.dmDepartmentToApprovalRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                // this.domain.programCodeList
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLoginIdRelation() {
        // if (!this.multiSelectLoginIdFindForm) {
        //     this.saveProgramToNcrApprovalRel(data);
        // }

        // for (var i = 0; i < this.dmDepartmentToApprovalRelationGridData.length; i++) { 
        //     if (this.dmDepartmentToApprovalRelationGridData[i].)
        // }
        this.saveProgramToNcrApprovalRel();
    }

    saveProgramToNcrApprovalRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;
        let param = angular.copy(this.domain.selectedProgram);
        // param.deptNumber = this.dmDepartmentToApprovalRelationGridData;
        param.gDepartmentToAprovalsList = this.dmDepartmentToApprovalRelationGridData;

        return this.dataService.updateGDepartments(param).then(data => {
            $log.info("saveDmCategoryData:", data);
            if (!data.data.success) {
                this.warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                //    let done = data.data.success;
                //     if (done) {
                //         if (idx < 0) {
                //             let newrec = angular.copy(record);
                //             this.domain.saveDmCategoryDataGridData.push(newrec);
                //             this.domain.dmCategoryGridData.push(newrec);
                //             this.domain.currentSelectedRecord = newrec;
                //             this.domain.currentRecordIndex = this.domain.saveDmCategoryDataGridData.length - 1;
                //         } else {
                //             this.domain.dmCategoryGridData[idx] = angular.copy(params);
                //             this.domain.currentSelectedRecord = this.domain.dmCategoryGridData[idx];
                //             this.domain.currentRecordIndex = idx;

                //             angular.copy(record, this.domain.currentSelectedRecord);

                //         }
                //     } else {
                //         // should never get here
                //         this.warningMessage = this.vari[0].UPDATE_FAILED;
                //         angular.element("#agWarningModal").modal("show");
                //     }
                this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.dmDepartmentToApprovalRelationGridData;
            }
        });
        // this.domain.dmDepartmentToApprovalRelationGridData = this.domain.selectedProgram.gDepartmentToAprovalsList;

        // let params = {
        //     "gDepartmentToAprovalsList": [],
        //     "gdepartmentsPk": 161,
        //     "deptCode": "MK-1",
        //     "deptNumber": "7101",
        //     "deptName": "MK-DEPT1",
        //     "businessUnit": "ERP",
        //     "appliesToDmViewer": "T",
        //     "rstatus": "A"
        // };
        // for (var i = 0; i < data.length; i++) {
        //     if(data[i].loginId ? data[i].loginId : data[i].loginid){
        //         var exists = false;
        //         let loginId = data[i].loginId ? data[i].loginId : data[i].loginid
        //         for (var j = 0; j < this.dmDepartmentToApprovalRelationGridData.length; j++) {
        //             exists = false;

        //             if (!this.multiSelectLoginIdFindForm && this.dmDepartmentToApprovalRelationGridData[j].loginid == loginId) {
        //                 exists = true;
        //                 break;
        //             } else if (this.multiSelectLoginIdFindForm && this.dmDepartmentToApprovalRelationGridData[j].loginid == loginId) {
        //                 exists = true;
        //                 break;
        //             }

        //         }
        //         if (!exists) {
        //             var ProgramDmApprovalRel = {
        //                 "programCode": this.domain.selectedProgram.programCode,
        //                 "approvalGroup": loginId,
        //                 "businessUnit": this.userData.businessUnit,
        //             };
        //             this.domain.selectedProgram.gDepartmentToAprovalsList.push(ProgramDmApprovalRel);
        //             // params.oldRecordKey = this.oldRecord.ncProgramToLoginPk ? this.oldRecord.ncProgramToLoginPk : 0;
        //         } else {
        //             this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST
        //             angular.element('#programToNcrApprovalRelWarningModal').modal('show'); 
        //             if (data[i].ncProgramToLoginPk == 0) {
        //                 this.setParamOnError();
        //             } else {
        //                 this.multiSelectLoginIdFindForm = false;
        //             }

        //         }
        //         params.programCode = this.domain.selectedProgram.programCode;
        //     } else{
        //         var exists = true;
        //         this.warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
        //         angular.element('#programToNcrApprovalRelWarningModal').modal('show');
        //         this.setParamOnError();
        //     }
        // }
        // if (!exists) {
        //     this.dataService.saveProgramToNcrApprovalCode(params).then(result => {
        //         if (result.data.message) {
        //             if (result.data.message == "ENTER_VALID_LOGIN_ID") {
        //                 this.warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
        //                 angular.element('#programToNcrApprovalRelWarningModal').modal('show');
        //                 if (this.oldRecord.ncProgramToLoginPk != 0) {
        //                     this.loadProgramToNcrApprovalData();
        //                 }
        //             } else {
        //                 this.warningMessage = result.data.message;
        //                 angular.element('#programToNcrApprovalRelWarningModal').modal('show');
        //             }

        //         } else {
        //             if (this.multiSelectLoginIdFindForm) {
        //                 this.relationDataEdited = false;
        //                 this.relationNewRecord = false;
        //                 this.multiSelectLoginIdFindForm = false;
        //             }
        //             this.dmDepartmentToApprovalRelationGridData = result.data.programNcrApprovalData;
        //             getGridInstance(this.gridListContainer).refresh();
        //         }
        //     });
        // }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.dmDepartmentToApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.dmDepartmentToApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.dmDepartmentToApprovalRelationFormViewService.getListGridColumns(this.vari[0], this.userData);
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
                self.selectedRelation = self.dmDepartmentToApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.dmDepartmentToApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.dmDepartmentToApprovalRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("approvalGroup", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("approvalGroup", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.dmDepartmentToApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.dmDepartmentToApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.dmDepartmentToApprovalRelationGridData);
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
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "approvalGroup") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.approvalGroup = args.value;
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
        this.gridDataCopyBeforeInserting = angular.copy(this.dmDepartmentToApprovalRelationGridData);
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
            this.saveProgramToDmApprovalRelMul(data);
        } else {
            let exist = false;
            for (let j = 0; j < this.dmDepartmentToApprovalRelationGridData.length; j++) {
                if (data[0].loginId === this.dmDepartmentToApprovalRelationGridData[j].approvalGroup) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].approvalGroup = data[0].loginId;
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].deptNumber = this.domain.selectedProgram.deptNumber;
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].notification = "T";
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].approvals = "T";
                this.dmDepartmentToApprovalRelationGridData[this.selectedRelationIndex].asmntOrder = 0;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }
        }
    }
    //Find Form End
    saveProgramToDmApprovalRelMul(data) {
        let dataToSave = [];
        let exist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.dmDepartmentToApprovalRelationGridData.length; j++) {
                if (data[i].loginId === this.dmDepartmentToApprovalRelationGridData[j].approvalGroup) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                    // param.gDepartmentToAprovalsList = this.dmDepartmentToApprovalRelationGridData;
                }
            }
            if (exist) {
                this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            }

            if (!exist) {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.newRec = this.selectedRelationIndex;
                // let param  = angular.copy(this.domain.selectedProgram);
                let param = {
                    approvalGroup: data[i].loginId,
                    approvals: "T",
                    asmntOrder: 0,
                    businessUnit: this.userData.businessUnit,
                    deptNumber: this.domain.selectedProgram.deptNumber,
                    notification: "T",
                }
                dataToSave.push(param);
                this.dmDepartmentToApprovalRelationGridData.push(param);
            }
        }
        if (dataToSave.length > 0) {
            this.saveProgramToNcrApprovalRel();
        }
    }
    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

}

export default dmDepartmentToApprovalRelationFormViewController;